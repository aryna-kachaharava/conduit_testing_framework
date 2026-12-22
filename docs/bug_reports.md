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
