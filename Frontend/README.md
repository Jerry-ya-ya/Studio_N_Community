# Frontend

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## GitHub Pages showcase

The Pages build displays the home page, website introduction, tutorial, worklog,
and mathematical knowledge graph. The opening animation and language selector
are included. Home cards load from
`src/assets/data/showcase-home-news.json`. Edit that file to publish static content.
The worklog uses `src/assets/doc`. The knowledge graph is an independently
built subject card, configured in `src/assets/data/subject-toolbox.json`.

Build from this directory with the repository subpath.

```powershell
npm ci
# While the local subject source is bundled, also run npm ci in ../calculus-toolbox.
npm run build:pages -- --base-href /Studio_N_Community/
```

Publish `dist/frontend/browser`. Pages uses hash URLs such as
`/Studio_N_Community/#/math-knowledge`, which support direct links and refreshes.
For a user site or custom domain served at the root, use `--base-href /`.

To publish after committing these changes, open the repository's Settings →
Pages and select **GitHub Actions** as the source. In Actions, run
**Publish static showcase** manually on `main`. The workflow builds the artifact
and deploys it to the `github-pages` environment using the base path supplied
by GitHub. Run it again after updating static data.

The Pages navigation exposes the five showcase pages. Account, administration,
and database-backed routes redirect to the home page. The Pages build loads
home cards locally and omits live repository statistics and service-worker
registration.

## Independent subject toolbox

The root `calculus-toolbox/` folder is a portable subject repository with its own
README, npm lockfile, data, translations, tests, and Pages workflow. Its README
defines the subject structure and iframe protocol for future subject owners.
Eden embeds the graph and explanation card together, with an independent-open link.

While `subject-toolbox.json` contains `"url": "subjects/calculus/"`, run
`npm ci` in `../calculus-toolbox` once. `npm start` and `npm run build:pages`
prepare its local bundle automatically. For a regular frontend build or Docker
build, run `npm run prepare:subject` first so `public/subjects/calculus/` is included.
The generated bundle is ignored by Git.

After moving the toolbox to its own repository and publishing it, replace the
URL with the HTTPS Pages URL ending in `/`. Eden then embeds that deployment
directly. If Nginx serves Eden, add the actual subject origin to the existing
Content-Security-Policy `frame-src` directive. Keep the subject's scripts, styles,
and data on that subject site. The local toolbox build is skipped for hosted URLs.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
