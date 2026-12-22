# Test Checklist — Conduit (`demo.realworld.show`)

**Environment:**

- Frontend: `https://demo.realworld.show`
- API Base URL: `https://api.realworld.show/api`
- Auth: `Local Storage` key `jwtToken` (opaque token `token_...`), sent via `authorization: Token <token>`

---

## 1. Main Checklist (25 checks: 12 API / 10 UI / 3 Mock)

### API Checks (12)

| ID     | Check                                                              | Expected Result                                                                                         | Priority | Level |
| :----- | :----------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------ | :------- | :---- |
| API-01 | User registration (`POST /users`)                                  | Status `201 Created`; response contains `user` object with `email`, `username`, and `token`             | P1       | API   |
| API-02 | User login (`POST /users/login`)                                   | Status `200 OK`; response contains `user` object with a valid `token`                                   | P1       | API   |
| API-03 | Login with invalid password (`POST /users/login`)                  | Error status _(verify exact code manually)_; error message `credentials invalid`                        | P1       | API   |
| API-04 | Registration with empty required field (`POST /users`)             | Status `422 Unprocessable Entity` _(verify exact code manually)_; validation error in response          | P2       | API   |
| API-05 | Create article (`POST /articles`)                                  | Status `201 Created`; response contains `article` with `slug`, `title`, `description`, `body`, `author` | P1       | API   |
| API-06 | Update own article (`PUT /articles/{slug}`)                        | Status `200 OK`; updated fields and `updatedAt` returned                                                | P1       | API   |
| API-07 | Delete own article (`DELETE /articles/{slug}`)                     | Status `204 No Content`; subsequent `GET /articles/{slug}` returns `404 Not Found`                      | P1       | API   |
| API-08 | Add and delete comment (`POST`/`DELETE /articles/{slug}/comments`) | `POST` returns `201 Created` with comment `id`; `DELETE .../comments/{id}` returns `204 No Content`     | P1       | API   |
| API-09 | Create article without token (`POST /articles`)                    | Status `401 Unauthorized` _(verify exact code manually)_                                                | P1       | API   |
| API-10 | Create article with empty title (`POST /articles`)                 | Status `422 Unprocessable Entity` _(verify exact code manually)_; validation error in response          | P2       | API   |
| API-11 | Update another user's article (`PUT /articles/{other-slug}`)       | Status `403 Forbidden` _(verify exact code manually)_                                                   | P1       | API   |
| API-12 | Get non-existent article (`GET /articles/non-existent-slug-12345`) | Status `404 Not Found`                                                                                  | P2       | API   |

### UI Checks (10)

| ID    | Check                                                          | Expected Result                                                                     | Priority | Level |
| :---- | :------------------------------------------------------------- | :---------------------------------------------------------------------------------- | :------- | :---- |
| UI-01 | User registration                                              | Account is created, user is logged in and redirected to the home page               | P1       | UI    |
| UI-02 | User login and session persistence                             | User logs in; after page reload (`F5`) session remains active (`jwtToken` persists) | P1       | UI    |
| UI-03 | User logout                                                    | Token is cleared, user is logged out and sees `Sign in` / `Sign up` links           | P1       | UI    |
| UI-04 | Create article                                                 | Article is published and its page opens with the entered title, body, and tags      | P1       | UI    |
| UI-05 | Edit own article                                               | Updated title/body are saved and displayed on the article page                      | P1       | UI    |
| UI-06 | Delete own article                                             | Redirects to the home page; article is removed from the user profile (`My Posts`)   | P1       | UI    |
| UI-07 | Add and delete comment                                         | Comment appears under the article after posting and disappears after deletion       | P1       | UI    |
| UI-08 | Direct access to `/editor` without login                       | User is redirected to the `Sign in` form                                            | P1       | UI    |
| UI-09 | Open non-existent article (`/article/non-existent-slug-12345`) | "Article not found" message is displayed _(known bug: BUG-01)_                      | P2       | UI    |
| UI-10 | Open article with special characters title (`$$$$$$$$$$`)      | Article page renders normally _(known bug: BUG-02)_                                 | P2       | UI    |

### Mock Checks (3)

| ID      | Check                                            | Expected Result                                                     | Priority | Level |
| :------ | :----------------------------------------------- | :------------------------------------------------------------------ | :------- | :---- |
| MOCK-01 | Mock empty global feed (`GET /articles` → `[]`)  | Empty state message is rendered cleanly without UI errors           | P2       | Mock  |
| MOCK-02 | Mock tags endpoint failure (`GET /tags` → `500`) | Home page does not crash; article feed remains usable               | P2       | Mock  |
| MOCK-03 | Mock slow `POST /articles` response (throttling) | Submit button prevents duplicate requests / double-click submission | P2       | Mock  |

---

## 2. Backlog (Out of Scope for Part 1)

- Like / unlike article (`POST` / `DELETE /articles/{slug}/favorite`)
- Follow / unfollow author (`POST` / `DELETE /profiles/{username}/follow`)
- Filter feed by tag (`GET /articles?tag={tag}`)
- User profile view and pagination (`GET /profiles/{username}`)

---

## 3. Environment Quirks

- **Duplicate emails on registration are allowed by design:** On this demo backend, registering again with an existing email (`ak@test.com`) using a different username and password creates a separate, isolated account instead of returning `422`.
- **Non-JWT token format:** The token is stored under the `jwtToken` key in `Local Storage`, but its value (`token_...`) is an opaque string rather than a 3-part JWT.
- **Inconsistent empty-form UX:** `Sign In` / `Sign Up` buttons are disabled when fields are empty, whereas `New Article` keeps the publish button enabled and displays inline validation errors (`title/description/body can't be blank`).
