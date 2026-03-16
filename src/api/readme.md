# API

Custom Axios instances for communicating with the backend. All API calls should use one of these two instances rather than importing Axios directly.

---

## Files

| File | Description |
|---|---|
| `privateApi.js` | Authenticated requests — automatically attaches the bearer token and handles 401 responses |
| `publicApi.js` | Unauthenticated requests — no token, used for login and other public endpoints |

---

## Usage

### privateApi
Use for any endpoint that requires authentication.

```javascript
import privateApi from '../api/privateApi';

privateApi.get('/user/me')
  .then(res => console.log(res.data))
  .catch(err => console.error(err))
```

The token is attached automatically via the request interceptor — never pass it manually.

### publicApi
Use for endpoints that do not require authentication.

```javascript
import publicApi from '../api/publicApi';

const formData = new URLSearchParams()
formData.append('username', username)
formData.append('password', password)

publicApi.post('/auth/login', formData)
  .then(res => console.log(res.data))
  .catch(err => console.error(err))
```

---

## Interceptors

**Request interceptor (`privateApi` only)** — reads the token from `localStorage` using `REACT_APP_TOKEN` and attaches it as a `Bearer` token on every request.

**Response interceptor (`privateApi` only)** — if the backend returns a `401`, the token is removed from `localStorage` and the user is redirected to `/login` automatically. This handles expired tokens mid-session globally so individual components don't need to handle it.

---

## Environment Variables

| Variable | Description |
|---|---|
| `REACT_APP_URL` | Base URL of the backend API |
| `REACT_APP_TOKEN` | Key used to store and retrieve the token from `localStorage` |

Both must be set in your `.env` file. See `.env.example` at the project root.

---

## Notes

- Never import Axios directly in components — always use `privateApi` or `publicApi`
- The login endpoint expects `URLSearchParams` (form data), not JSON
- Token storage uses `localStorage` — see `src/utils/Auth.js` for token validation utilities