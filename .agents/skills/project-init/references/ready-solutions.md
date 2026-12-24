# Ready solutions

## Selection workflow

1. Read the existing manifests and lockfiles to identify each stack, framework, and version. For a mixed stack, evaluate each manifest separately and check that the proposed starters work together. Record missing or ambiguous version evidence as unknown.
2. Verify the exact compatible starter release and its publication date on the official maintainer's release page or linked package registry. Check runtime compatibility and security advisories. Pin the starter release itself and any separate generator release the preview proposes. If an example cannot select the pin, verify a release-specific retrieval method before confirming the starter.
3. Record the starter name, canonical source URL, exact version, release date, and verification date in the preview. `Checked` below is the date the catalog source was checked. Verify the release again when selecting a starter.
4. Offline, require a verified local release artifact and saved evidence tying it to the official source, exact version, release date, and verified integrity. Without that evidence, report no confirmed starter for that manifest.
5. Show the proposed command, destination, file effects, downloads, and dependency installs as preview text. During init, do not write starter files or application code, download starter artifacts, install dependencies, or run starter commands or scripts.

## Catalog

The commands identify each starter. Resolve and show the exact pin in the preview.

| Type | Official source + starter command | Version rule | Checked | Init verdict |
| --- | --- | --- | --- | --- |
| <a id="laravel"></a>Laravel | [Installation](https://laravel.com/docs/installation) · `laravel new <name>` | Pin exact official release | 2026-12-23 | Preview only |
| <a id="symfony"></a><a id="existing-symfony"></a>Symfony | [Setup](https://symfony.com/doc/current/setup.html) · `composer create-project symfony/skeleton` | Pin exact official release | 2026-12-23 | Preview only |
| <a id="slim"></a>Slim | [Slim v4 documentation](https://www.slimframework.com/docs/v4/) · `composer create-project slim/slim-skeleton` | Pin exact official release | 2026-12-23 | Preview only |
| <a id="django"></a>Django | [Cookiecutter Django](https://github.com/cookiecutter/cookiecutter-django) · `cookiecutter gh:cookiecutter/cookiecutter-django` | Pin [2026.9.8](https://github.com/cookiecutter/cookiecutter-django/releases/tag/2026.9.8) (`--checkout 2026.9.8`, released 2026-09-09 UTC) | 2026-12-23 | Preview only |
| <a id="fastapi"></a>FastAPI | [Full Stack FastAPI Template](https://fastapi.tiangolo.com/project-generation/) · `git clone --branch <release-tag> --depth 1 https://github.com/fastapi/full-stack-fastapi-template.git <name>` | Pin exact official template release | 2026-12-23 | Preview only |
| <a id="nextjs"></a>Next.js | [Create Next App](https://nextjs.org/docs/app/api-reference/cli/create-next-app) · `pnpm create next-app <name>` | Pin exact official release | 2026-12-23 | Preview only |
| <a id="vite"></a>Vite | [Getting Started](https://vite.dev/guide/) · `npm create vite <name>` | Pin exact official release | 2026-12-23 | Preview only |
| <a id="vue"></a>Vue | [Quick Start](https://vuejs.org/guide/quick-start.html) · `npm create vue` | Pin exact official release | 2026-12-23 | Preview only |
| <a id="angular"></a>Angular | [Angular CLI](https://angular.dev/cli/new) · `ng new <name>` | Pin exact official release | 2026-12-23 | Preview only |
| <a id="nestjs"></a>NestJS | [CLI usages](https://docs.nestjs.com/cli/usages) · `nest new <name>` | Pin exact official release | 2026-12-23 | Preview only |
| <a id="astro"></a>Astro | [Installation](https://docs.astro.build/en/install-and-setup/) · `npm create astro` | Pin exact official release | 2026-12-23 | Preview only |
| <a id="sveltekit"></a>SvelteKit | [Creating a project](https://svelte.dev/docs/kit/creating-a-project) · `npx sv create <name>` | Pin exact official release | 2026-12-23 | Preview only |
| <a id="node"></a>Node.js | [Node.js](https://nodejs.org/) · `npm init` | Pin exact LTS | 2026-12-23 | Preview only |
| <a id="go"></a>Go | [Go Blueprint](https://github.com/Melkeydev/go-blueprint) · `go-blueprint create` | Pin exact maintainer release | 2026-12-23 | Preview only |
| <a id="html5-boilerplate"></a>HTML5 Boilerplate | [HTML5 Boilerplate](https://github.com/h5bp/html5-boilerplate) · `npx create-html5-boilerplate <name>` | Pin exact official release | 2026-12-23 | Preview only |
| <a id="python-package"></a>Python package | [Cookiecutter PyPackage](https://github.com/audreyfeldroy/cookiecutter-pypackage) · `cookiecutter gh:audreyfeldroy/cookiecutter-pypackage` | Pin exact maintainer release | 2026-12-23 | Preview only |
| <a id="ml-data"></a>ML/data | [Cookiecutter Data Science](https://github.com/drivendataorg/cookiecutter-data-science) · `ccds` | Pin exact maintainer release | 2026-12-23 | Preview only |

The requested `github.com/cookiecutter/cookiecutter-pypackage` URL returned HTTP 404. Cookiecutter's [usage documentation](https://cookiecutter.readthedocs.io/en/latest/usage.html) points to the maintainer repository used in the catalog.
