# Pages

Page-level components organised by domain. Each subfolder contains a dedicated README covering the pages within it.

---

## Structure

| File/Folder          | Description                              |
|----------------------|------------------------------------------|
| `Homepage.jsx`       | Public landing page                      |
| `Login.jsx`          | Login page                               |
| `Protected/`         | Pages requiring authentication           |
| `ErrorPage.jsx`      | Dynamic error handling page              |
| `ErrorMessages.json` | Json containing all error page messages. |

---

## Adding a New Page

1. Create the page file in the appropriate subfolder
2. Register the route in `src/App.js`
3. If the page requires authentication, place the route inside the `ProtectRoutes` wrapper
4. Update the subfolder README and the routes table above