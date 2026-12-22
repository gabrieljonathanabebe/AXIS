import js from '@eslint/js'
import boundaries from 'eslint-plugin-boundaries'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

// ===== LAYERS ================================================================
/**
 * Layers of `src/` from bottom to top (DEVELOPMENT.md, section 21), as
 * name and path. Each imports only itself and the layers below it; the
 * exceptions are in `getImportableLayers` and `LAYER_POLICIES`.
 */
const LAYERS = [
  ['shared-root', 'src/shared/*.ts'],
  ['api', 'src/shared/api'],
  ['blocks', 'src/shared/blocks'],
  ['format', 'src/shared/format'],
  ['ui', 'src/shared/ui'],
  ['style', 'src/style'],
  ['datasets', 'src/datasets'],
  ['queries', 'src/queries'],
  ['definition', 'src/visuals/definition'],
  ['charts', 'src/charts'],
  ['cards', 'src/cards'],
  ['visuals', 'src/visuals'],
  ['dashboard', 'src/dashboard'],
  ['ai', 'src/ai'],
  ['editor', 'src/editor'],
  ['app', 'src/app'],
  ['entry', 'src/main.tsx'],
]

/** Layers that hold one kind of visual each. */
const KIND_LAYERS = ['charts', 'cards']

/**
 * Lists the layers a layer may import: itself and everything below it. Of
 * the kinds, a kind sees only itself, and above them only `visuals`, home
 * of the registry, sees any.
 * @param {string} layer name of the importing layer
 * @param {number} index its position in `LAYERS`
 */
function getImportableLayers(layer, index) {
  return LAYERS.slice(0, index + 1)
    .map(([name]) => name)
    .filter(
      (name) =>
        !KIND_LAYERS.includes(name) || name === layer || layer === 'visuals',
    )
}

/** Whether a layer is made of single files instead of a folder. */
const isFileLayer = ([, path]) => /\.tsx?$/.test(path)

/**
 * Selects layers for a policy: the plugin knows folders as elements and
 * single files by their category.
 * @param {string[]} names names of the layers
 */
function selectLayers(names) {
  return [{ element: { types: names } }, { file: { categories: names } }]
}

/**
 * Builds a policy that lets one layer import the given layers.
 * @param {string} from name of the importing layer
 * @param {string[]} to names of the layers it may import
 * @param {object} [only] narrows the policy, e.g. to type imports
 */
function allowImports(from, to, only = {}) {
  return {
    allow: { ...only, to: selectLayers(to) },
    from: selectLayers([from]),
  }
}

/** The layers, plus the two imports that do not point down. */
const LAYER_POLICIES = [
  ...LAYERS.map(([name], index) =>
    allowImports(name, getImportableLayers(name, index)),
  ),
  // The grammar of the forms lives next to the components that draw it.
  allowImports('blocks', ['ui'], { dependency: { kind: 'type' } }),
  // Layers order what runs in the app; the tests of a block check its form.
  {
    allow: { to: { file: { categories: 'form-rules' } } },
    from: { file: { categories: 'block-test' } },
  },
  // The switch `?next` loads the old frontend; goes away with `legacy/`.
  allowImports('entry', ['legacy']),
]

// ===== NAMES IN CODE =========================================================
/**
 * Forbids comparing a value with fixed names, as `a.type === 'bar'` or in
 * a `switch`; code asks the definition for a property instead (M6).
 * @param {string} operand how the name of the compared value ends
 * @param {string[]} names the names nobody may compare with
 * @param {string} message what to do instead
 */
function forbidComparison(operand, names, message) {
  const literal = `Literal[value=/^(${names.join('|')})$/]`
  const value = [
    `> Identifier[name=/${operand}$/i]`,
    `> MemberExpression[property.name=/${operand}$/i]`,
    `> ChainExpression[expression.property.name=/${operand}$/i]`,
  ].join(', ')

  return [
    {
      message,
      selector: `BinaryExpression[operator=/^[!=]==?$/]:has(> ${literal}):has(${value})`,
    },
    {
      message,
      selector: `SwitchStatement:has(${value}) > SwitchCase > ${literal}`,
    },
  ]
}

/**
 * Requires the suffix of a form in the name of every constant of its type.
 * @param {string} type pattern of the type name, e.g. `GroupForm`
 * @param {string} suffix ending of the constant, e.g. `_GROUP_FORM`
 */
function requireFormName(type, suffix) {
  const constant =
    ':matches(Program, ExportNamedDeclaration) > VariableDeclaration > ' +
    `VariableDeclarator:not([id.name=/${suffix}$/])`

  return [
    'id.typeAnnotation.typeAnnotation.typeName.name',
    'id.typeAnnotation.typeAnnotation.elementType.typeName.name',
    'init.typeAnnotation.typeName.name',
    'init.typeAnnotation.elementType.typeName.name',
  ].map((path) => ({
    message: `A constant of this type is named …${suffix}.`,
    selector: `${constant}[${path}=/^${type}$/]`,
  }))
}

const KIND_COMPARISONS = forbidComparison(
  'kind',
  ['chart', 'card'],
  'Only the registry and the kind itself ask for a kind (M6).',
)

const CHART_TYPE_COMPARISONS = forbidComparison(
  'type',
  ['bar', 'line', 'pie', 'donut', 'scatter'],
  'Ask the ChartTypeDefinition for a property, not for the type (M6).',
)

const FORM_NAMES = [
  ...requireFormName('SectionForm', '_SECTION_FORM'),
  ...requireFormName('GroupForm', '_GROUP_FORM'),
  ...requireFormName('[A-Za-z]*ControlForm', '_CONTROL_FORM'),
  ...requireFormName('GroupEntry', '_GROUP_ENTRIES'),
]

// ===== CONFIG ================================================================
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
    },
  },
  // New code only: the old frontend is exempt until it is deleted.
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/legacy/**'],
    plugins: { boundaries },
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-import-type-side-effects': 'error',
      'boundaries/dependencies': [
        'error',
        { default: 'disallow', policies: LAYER_POLICIES },
      ],
      'boundaries/no-unknown-files': 'error',
      'no-restricted-syntax': [
        'error',
        ...KIND_COMPARISONS,
        ...CHART_TYPE_COMPARISONS,
        ...FORM_NAMES,
      ],
    },
    settings: {
      'boundaries/elements': [
        { pattern: 'src/legacy', type: 'legacy' },
        ...LAYERS.filter((layer) => !isFileLayer(layer)).map(
          ([type, pattern]) => ({ pattern, type }),
        ),
      ],
      'boundaries/files': [
        ...LAYERS.filter(isFileLayer).map(([category, pattern]) => ({
          category,
          pattern,
        })),
        { category: 'block-test', pattern: 'src/shared/blocks/**/*.test.ts' },
        {
          category: 'form-rules',
          pattern: 'src/shared/ui/form/formRules.ts',
        },
      ],
      'import/resolver': { typescript: { project: 'tsconfig.app.json' } },
    },
  },
  // Options of a rule replace each other: each block repeats what still holds.
  {
    files: ['src/{charts,cards}/**/*.{ts,tsx}', 'src/visuals/registry.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        ...CHART_TYPE_COMPARISONS,
        ...FORM_NAMES,
      ],
    },
  },
  {
    files: ['src/charts/chartTypeDefinitions.ts'],
    rules: { 'no-restricted-syntax': ['error', ...FORM_NAMES] },
  },
  {
    files: ['src/**/types.ts'],
    ignores: ['src/legacy/**', 'src/datasets/types.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          message: 'A type lives in the file that defines it (S5).',
          selector: 'Program',
        },
      ],
    },
  },
])
