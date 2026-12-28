# Conduit Testing Framework

Automated UI and API tests for the Conduit (RealWorld) demo app.

- UI: https://demo.realworld.show
- API: https://api.realworld.show/api

## Tech stack

TypeScript, Playwright Test, zod, Faker, dotenv, ESLint, Prettier, GitHub Actions.

## How to run

First clone the repository and create the `.env` file:

```bash
git clone https://github.com/aryna-kachaharava/conduit_testing_framework.git
cd conduit_testing_framework
cp .env.example .env
```

### Locally

Requires Node.js 24.

```bash
npm ci
npx playwright install
npm test
```

### In Docker

Requires Docker. Node.js and browsers are already in the image.

```bash
docker build -t conduit-tests .
docker run --rm --ipc=host --env-file .env conduit-tests
```

### Reports

After a local run:

```bash
npx playwright show-report
npx allure generate ./allure-results
npx allure open ./allure-report
```

Other commands: `npm run lint`, `npm run typecheck`, `npm run format`.

## Test coverage

25 tests: 12 API, 10 UI, 3 with network mocks. See [the checklist](docs/test_checklist.md).

## Project structure

- `tests/api`, `tests/ui`: tests
- `pages`: Page Objects and shared components
- `fixtures`: registered user, authorized request and page
- `api`: reusable API calls
- `schemas`: zod response schemas
- `utils`: test data generators
- `docs`: checklist and bug reports

## Design decisions

- Tests that need an account create a new user, so they don't depend on each other.
- UI preconditions are prepared through the API, which is faster and more stable.
- Page Objects use composition for the shared header.
- zod validates auth and error responses.
- Tests run with `workers: 1` because parallel registrations can receive the same token (BUG-03).
- Known defects are marked with `test.fail()`.

## Report

![Allure report](docs/screenshots/allure.png)

## Known bugs

| ID     | Summary                                        |
| ------ | ---------------------------------------------- |
| BUG-01 | Blank page for a non-existent article          |
| BUG-02 | Blank page for a title with special characters |
| BUG-03 | Same token issued to different users           |

Details:
![BUG-01](docs/screenshots/bug-01.png)
![BUG-02, step 1](docs/screenshots/bug-02.1.png)
![BUG-02, step 2](docs/screenshots/bug-02.2.png)
