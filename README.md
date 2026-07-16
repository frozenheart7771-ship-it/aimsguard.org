kind = "web"
previewPath = "/"
title = "AIMS Guard"
version = "1.0.0"
id = "artifacts/aims-guard"
router = "path"

[[integratedSkills]]
name = "react-vite"
version = "1.0.0"

[[services]]
name = "web"
paths = [ "/" ]
localPort = 24093

[services.development]
run = "pnpm --filter @workspace/aims-guard run dev"

[services.production]
build = [ "pnpm", "--filter", "@workspace/aims-guard", "run", "build" ]
publicDir = "artifacts/aims-guard/dist/public"
serve = "static"

[[services.production.rewrites]]
from = "/*"
to = "/index.html"

[services.env]
PORT = "24093"
BASE_PATH = "/"
