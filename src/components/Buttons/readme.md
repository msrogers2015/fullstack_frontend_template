# Buttons

Reusable button components.

---

## Components

| File | Description |
|---|---|
| `Logout.jsx` | A dynamic logout button that clears the token and redirects to `/login` |

---

## Logout Button

Accepts a `buttonType` prop to control the visual style and an optional `customClasses` prop for additional Bootstrap or CSS classes.

```jsx
import LogoutButton from '../components/Buttons/Logout';

<LogoutButton buttonType='outline' />
<LogoutButton buttonType='filled' customClasses='mt-2' />
```

### Props

| Prop | Type | Default |
|---|---|---|
| `buttonType` | `string` | required |
| `customClasses` | `string` | `null` |