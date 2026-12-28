# Bug Reports — Conduit (`demo.realworld.show`)

## BUG-01. Blank screen on a non-existent article page

- **Steps:**
  1. Open `https://demo.realworld.show/article/non-existent-slug-12345`.
- **Expected Result:**
  A clear "Article not found" message is displayed (optionally with a link back to the home page).
- **Actual Result:**
  Only the top navigation bar is visible (blank page). In DevTools → Network, `GET /api/articles/non-existent-slug-12345` and `GET /api/articles/non-existent-slug-12345/comments` return `404 Not Found`.
- **Priority:** P2

---

## BUG-02. Blank screen when opening an article with a special-characters title

- **Steps:**
  1. Log in and open `New Article`.
  2. Create an article with title `$$$$$$$$$$` (and any valid description/body).
  3. Go to the user profile (`My Posts`).
  4. Click on the created article `$$$$$$$$$$`.
- **Expected Result:**
  The article page opens and displays its title, author, and body content.
- **Actual Result:**
  The article is saved and appears in `My Posts`, but clicking it renders a blank white screen with only the top header visible. _(Check the `slug` returned by `POST /api/articles` to confirm whether slug generation causes the routing failure.)_
- **Priority:** P2

---

## BUG-03. Different users receive the same auth token under parallel registration

- **Environment:** API `https://api.realworld.show/api`, Windows, Node.js 24.18.0, Playwright Test (API project). Found on 2026-12-27.
- **Steps:**
  1. In parallel, register several new users with unique usernames and emails (`POST /api/users`).
  2. For each user, send `GET /api/user` with the token returned at registration.
  3. With the same token, create an article (`POST /api/articles`).
- **Expected Result:**
  Each user receives a unique token. `GET /api/user` returns that user, and the article author is that user.
- **Actual Result:**
  Several users receive an identical token (`token_e1d1…`). `GET /api/user` returns another user's profile, and the article is created under that user's name.
- **Reproducibility:** Intermittent. In a parallel run with `--repeat-each=20`, 17 of 20 runs failed on the author check. With `--workers=1`, the runs passed.
- **Impact:** A user can act on behalf of another user's account.
- **Severity:** Critical
- **Priority:** P1
- **Workaround in tests:** `workers: 1` in `playwright.config.ts`.

---

## BUG-04. Double-clicking "Publish Article" sends two requests

- **Environment:** `https://demo.realworld.show`, Chromium (Playwright), Windows. Found on 2026-12-28.
- **Steps:**
  1. Log in and open `New Article`.
  2. Fill in title, description and body.
  3. Double-click `Publish Article` while the server has not yet responded.
- **Expected Result:**
  Exactly one `POST /api/articles` request is sent.
- **Actual Result:**
  Two `POST /api/articles` requests are sent.
- **Priority:** P2
- **Automated test:** MOCK-03 (marked with `test.fail`)
