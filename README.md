# Conduit Testing Framework

Automated UI and API tests for the Conduit (RealWorld) demo app.

- UI: https://demo.realworld.show
- API: https://api.realworld.show/api

## Tech stack

TypeScript, Playwright Test, zod, Faker, dotenv, ESLint, Prettier, GitHub Actions.

## How to run

Requires Node.js 24.

```bash
git clone https://github.com/aryna-kachaharava/conduit_testing_framework.git
cd conduit_testing_framework
npm ci
npx playwright install
cp .env.example .env
npm test
```

Other commands: `npm run lint`, `npm run typecheck`, `npm run format`, `npx playwright show-report`.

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
![BUG-01](screenshots/bug-01.png)
![BUG-02, step 1](screenshots/bug-02.1.png)
![BUG-02, step 2](screenshots/bug-02.2.png)
