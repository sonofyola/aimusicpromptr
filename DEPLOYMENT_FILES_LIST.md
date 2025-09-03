# Files Needed for Netlify Deployment

## Essential Files (MUST HAVE):
- package.json
- App.tsx
- index.ts
- netlify.toml
- public/_redirects

## App Structure:
- /app/ (folder with all app files)
- /components/ (folder with all components)
- /screens/ (folder with all screens)
- /utils/ (folder with utilities)
- /contexts/ (folder with contexts)
- /assets/ (folder with images and fonts)
- /types/ (folder with TypeScript types)

## Config Files:
- babel.config.js
- metro.config.ts
- tsconfig.json
- app.json
- basic.config.ts
- kiki.config.ts

## Build Files:
- polyfills.js
- .gitignore

## DO NOT UPLOAD:
- .env.local (contains secrets!)
- node_modules/ (too big, will be installed automatically)
- .expo/ (cache files)
- yarn.lock (optional, but can include)