# React Demo App – People Directory

A small React app with three pages: phone-number login, a searchable list of users, and a user detail page. Data comes from the public [JSONPlaceholder](https://jsonplaceholder.typicode.com) API.

## Tech stack

- React 18 (functional components + Hooks)
- React Router v6 for routing and protected routes
- Context API for auth state, persisted in `localStorage`
- Custom responsive CSS (no UI library)
- Vite for dev server and build
- Jest + React Testing Library for unit tests

## Getting started

Requires Node.js 18+.

```bash
npm install
npm run dev      # start dev server at http://localhost:5173
npm test         # run unit tests
npm run build    # production build in /dist
```

## Demo login

Use the mock phone number **+254712345678**.

Validation rules:
- Field is required
- Must start with the country code `+254`
- Must have exactly 9 digits after `+254`
- Any other correctly formatted number shows a "not registered" error (mock auth)

## Features

- **Login page** – phone validation with inline error messages; on success redirects to the main page. Login state survives a page refresh via `localStorage`.
- **Main page** – fetches users from `/users`, with a search bar that filters live by name, username, email or company. Loading, error (with retry) and empty states are handled.
- **Detail page** – shows contact, company and address info plus the user's posts (`/posts?userId=`), with a link back to the list.
- **Protected routes** – main and detail pages redirect to login when not signed in. Log out from the header.

## Project structure

```
src/
├── components/   Header, SearchBar, UserListItem, StatusMessage, ProtectedRoute
├── context/      AuthContext (login state + localStorage)
├── pages/        LoginPage, MainPage, DetailPage
├── services/     api.js (JSONPlaceholder requests)
├── utils/        validation.js (phone validation, mock login, search filter)
├── __tests__/    Unit and component tests
├── App.jsx       Routes
└── main.jsx      Entry point
```

## Tests

- `validation.test.js` – unit tests for phone validation, mock login and search filtering
- `LoginPage.test.jsx` – component tests for empty input, missing country code, and successful login redirect
## Author

Sadia Manzoor
GitHub: https://github.com/sadiamanzoorqureshi786-ctrl