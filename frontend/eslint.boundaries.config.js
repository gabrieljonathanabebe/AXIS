import boundaries from 'eslint-plugin-boundaries'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

// Layer check (DEVELOPMENT.md, S3 and S4): imports only point down the
// layers from ARCHITECTURE.md, object kinds never import each other.
// Inside shared/ui the folders follow the layers of DEVELOPMENT.md,
// section 21: each layer imports only layers below it, display from
// anywhere, and every layer may open the empty Editor frame in a popover.
// Reports warnings only; part 10 of the refactoring moves these rules into
// eslint.config.js as errors.

// ===== LAYERS ================================================================
/**
 * Layers of shared/ui from bottom to top; each may import the layers
 * before it. Display, the Editor frame and the content editors sit
 * outside the chain.
 */
const UI_LAYERS = ['primitives', 'controls', 'rows', 'groups', 'containers']

/** What every layer of shared/ui may import besides the layers below. */
const UI_BASE = ['shared', 'display', 'editorFrame']

/**
 * Layers that may put a content editor (`…Editor`, e.g. `PaintEditor`)
 * into the popover of their control: a popover starts a new hierarchy, so
 * this is no import upward. Controls never may, or rings would form.
 */
const EDITOR_HOSTS = ['rows', 'groups', 'containers']

/** All of shared, the UI layers included. */
const SHARED = [
  'shared',
  'display',
  'editorFrame',
  'editors',
  ...UI_LAYERS,
  'tiles',
  'uiViews',
]

/** Layers every object kind and the orchestration may import. */
const BASE_LAYERS = [...SHARED, 'data', 'objects', 'kindRegistry']

/** Object kinds; each may only import itself and the base layers. */
const OBJECT_KINDS = ['chart', 'card', 'table']

/**
 * Builds a policy that lets one element type import the given types.
 * @param {string} from element type of the importing file
 * @param {string[]} to element types it may import
 */
function allow(from, to) {
  return {
    allow: { to: { element: { types: to } } },
    from: { element: { type: from } },
  }
}

// ===== CONFIG ================================================================
export default defineConfig([
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { parser: tseslint.parser },
    plugins: { boundaries },
    rules: {
      'boundaries/dependencies': [
        'warn',
        {
          default: 'disallow',
          policies: [
            allow('shared', ['shared']),
            allow('display', ['shared', 'display']),
            ...UI_LAYERS.map((layer, index) =>
              allow(layer, [
                ...UI_BASE,
                ...UI_LAYERS.slice(0, index + 1),
                ...(EDITOR_HOSTS.includes(layer) ? ['editors'] : []),
              ]),
            ),
            allow('editors', [...UI_BASE, ...UI_LAYERS, 'editors']),
            allow('editorFrame', [...UI_BASE, 'primitives', 'groups']),
            allow('tiles', [...UI_BASE, 'tiles']),
            allow('uiViews', [...UI_BASE, ...UI_LAYERS, 'uiViews']),
            allow('data', [...SHARED, 'data']),
            allow('objects', BASE_LAYERS),
            allow('kindRegistry', [...BASE_LAYERS, ...OBJECT_KINDS]),
            ...OBJECT_KINDS.map((kind) => allow(kind, [...BASE_LAYERS, kind])),
            allow('orchestration', [
              ...BASE_LAYERS,
              ...OBJECT_KINDS,
              'orchestration',
            ]),
            allow('entry', ['orchestration']),
          ],
        },
      ],
    },
    settings: {
      'boundaries/elements': [
        { mode: 'full', pattern: 'src/main.tsx', type: 'entry' },
        {
          mode: 'full',
          pattern: 'src/shared/ui/containers/Editor.tsx',
          type: 'editorFrame',
        },
        {
          mode: 'full',
          pattern: 'src/shared/ui/containers/*Editor.tsx',
          type: 'editors',
        },
        { pattern: 'src/shared/ui/display', type: 'display' },
        { pattern: 'src/shared/ui/primitives', type: 'primitives' },
        { pattern: 'src/shared/ui/controls', type: 'controls' },
        { pattern: 'src/shared/ui/rows', type: 'rows' },
        { pattern: 'src/shared/ui/groups', type: 'groups' },
        { pattern: 'src/shared/ui/containers', type: 'containers' },
        { pattern: 'src/shared/ui/tiles', type: 'tiles' },
        { mode: 'full', pattern: 'src/shared/ui/*.tsx', type: 'uiViews' },
        { pattern: 'src/shared', type: 'shared' },
        { pattern: 'src/(datasets|queries)', type: 'data' },
        {
          mode: 'full',
          pattern:
            'src/objects/(types|objectDefinitions|createObject|getObjectTitle|resolveFormatElement).ts',
          type: 'kindRegistry',
        },
        { pattern: 'src/objects', type: 'objects' },
        { pattern: 'src/charts', type: 'chart' },
        { pattern: 'src/cards', type: 'card' },
        { pattern: 'src/table', type: 'table' },
        {
          pattern: 'src/(workspace|app|actions|ai|dashboardStyle)',
          type: 'orchestration',
        },
      ],
      'import/resolver': { typescript: { project: 'tsconfig.app.json' } },
    },
  },
])
