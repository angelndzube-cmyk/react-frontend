# Beginning React with Hooks: chapter 7, finished (Vite)

The project after chapter 7: `GitHub.jsx` gets users from the GitHub search API with Axios and `useEffect`, shows a loading spinner (`react-loading`) while it waits, and has a search form. `App.jsx` shows only that component; the files from earlier chapters are still in `src/`.

```
npm install
npm run dev
```

Open http://localhost:5173. Needs Node.js 20.19 or newer (or 22.12+) and an internet connection. GitHub allows only about 10 searches a minute per address without a login; if the page says it could not get users, wait a minute.
