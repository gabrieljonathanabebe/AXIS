"""Print the OpenAPI schema of the app as JSON, without starting a server.

The frontend generates its API types from it (`npm run api:types`).
"""

import json

from app.main import app

print(json.dumps(app.openapi(), indent=2))
