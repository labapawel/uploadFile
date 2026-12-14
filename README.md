# UploadFile

This project uses Angular 22.3.3 and Angular CLI/build tools 22.3.1 with TypeScript 6.0.

## Requirements and installation

Use Node.js 22.22.3+, 24.15+, or 26.x (validated with Node 24.18.0), and npm.
Run `npm ci` to install the locked dependency tree. Internet Explorer is no longer supported.
The framework packages must be upgraded together; do not override the router independently.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `npm run build` for a production build. Deploy the contents of `dist/uploadFile/browser/`.
Use `npm run build -- --configuration development` for a development build.

## Running unit tests

Run `npm test` to execute the component tests with Vitest and jsdom through the Angular unit-test builder.
The tests cover app creation, its title and uploader rendering, file picker activation, and polling cleanup.

## Running end-to-end tests

The legacy Protractor examples remain in `e2e/` for reference, but are not executable with this toolchain.
Protractor, TSLint, Karma, node-sass, and the webpack-era Angular builder were retired during the security migration.
The old `lint` and `e2e` commands were removed because their builders are unsupported.
Unused Angular 4/5-era upload libraries and core-js were removed; the uploader uses Angular HttpClient directly.
Bootstrap CSS remains on the compatible 4.x line; the file picker now uses the native DOM API.

## Security verification

Run `npm audit` and `npm ls @angular/router node-forge compression tar fsevents --all`.
Check both router advisories GHSA-ff3f-86qr-9cv3 and GHSA-62vg-58rm-qff7 against the locked version.
The modern build chain removes the old bundled fsevents/tar dependency rather than overriding its embedded copy.
The requested `tar: ^8.1.8` override prevents future tar 7 resolution.
Angular CLI 22 removes the pacote dependency, whose tar 7 stream API was incompatible with a tar 8 override.
Legacy default change detection and zone-based updates are explicitly retained for the uploader.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI README](https://github.com/angular/angular-cli/blob/master/README.md).
