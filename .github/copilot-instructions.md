## Quick orientation

This is a small single-page application bootstrapped with Create React App (CRA). Key entry points and useful files:

- `src/index.js` — app entry; mounts the React tree (uses element id `root`).
- `src/App.jsx` — primary UI for the site (chat widget, hero, listings). This file contains the chatbot placeholder logic (`messages` state + `handleSend`).
- `src/index.css`, `src/App.css` — global and component styles. Tailwind utilities are used directly in JSX.
- `public/` — static assets and `index.html`.
- `tailwind.config.js`, `postcss.config.js` — Tailwind/PostCSS configuration.
- `package.json` — scripts: `npm start`, `npm run build`, `npm test`, `npm run eject`.

## Big-picture architecture (what an AI needs to know)

- Single-page React app (client-only). No backend code in this repo. The chatbot is a front-end placeholder inside `src/App.jsx` — network/API hooks are not implemented.
- Styling is done with Tailwind utility classes in JSX; `tailwind.config.js` controls any theme/customization.
- Animations use `framer-motion` and icons come from `lucide-react` and `@radix-ui/react-icons`.

If you need to add server/API integration, implement a small service in `src/services/` (e.g. `src/services/chat.js`) and call it from `handleSend` in `src/App.jsx`.

## Developer workflows and explicit commands

- Install deps: `npm install`
- Start dev server (hot reload): `npm start` (CRA default, serves on localhost:3000)
- Run tests: `npm test`
- Build production bundle: `npm run build`

Note: `@craco/craco` appears in `package.json` dependencies but current `scripts` use `react-scripts` — don't assume CRACO customization is active unless `scripts` are updated to use `craco`.

## Project-specific patterns and conventions

- Prefer small functional components exported as default (see `src/App.jsx` — default export is a function component).
- Component files use `.jsx` extension when they contain JSX.
- Styling is inline via Tailwind className strings; avoid adding large CSS files unless necessary. Use `index.css` for global Tailwind directives.
- Local state is handled with React `useState` (no Redux/Context present). Example: initial chatbot state is set with `useState([{ from: 'bot', text: '👋 Hi there!...' }])` in `src/App.jsx`.

## Integration points and where to implement changes

- Chatbot/API: `src/App.jsx` — the `handleSend` function currently appends a placeholder response. Replace or augment it to call an external API. Example integration pattern:
  - Create `src/services/chat.js` to wrap fetch/axios calls and export `sendMessage(userText)`.
  - In `src/App.jsx` call `sendMessage(input).then(botReply => setMessages(...))`.
- Environment variables: use CRA `.env` files with `REACT_APP_` prefixes for API keys (e.g. `REACT_APP_CHAT_API_URL`).
- Static assets: add images/icons to `public/` and reference them with absolute paths (e.g. `/logo192.png`) or import inside `src`.

## Tests and linting

- Testing libs (React Testing Library, Jest DOM) are present in `package.json` dependencies. No tests exist yet; add tests under `src/__tests__/` or `src/__tests__/*.(test|spec).js`.

## Debugging hints

- If the dev server fails to start, check terminal output from `npm start` for missing peer deps or port conflicts.
- Tailwind classes are visible in the DOM; if styles are missing ensure `index.css` contains the Tailwind directives and that `postcss.config.js` and `tailwind.config.js` are intact.

## Files to inspect when making changes

- `src/App.jsx` — first stop for UI/behavior changes (chat, listings, hero)
- `src/index.js` — app mounting and bootstrap behavior
- `tailwind.config.js`, `postcss.config.js`, `src/index.css` — styling pipeline
- `public/index.html` — root HTML and meta for deployment
- `package.json` — scripts and dependency list

## Examples from the repository (copyable patterns)

- Chat placeholder (from `src/App.jsx`):

  const [messages, setMessages] = useState([
    { from: 'bot', text: '👋 Hi there! Welcome to Comfort Homefinders.' }
  ])

  // replace this with a real API call
  const handleSend = () => { /* currently appends a user + placeholder bot message */ }

## Final notes

Keep changes minimal and local to `src/` when prototyping. If you add build tool overrides (CRACO), update `package.json` scripts accordingly and document the change here.

If anything in this file is unclear or you want more detail (for example, a recommended `src/services/chat.js` scaffold), tell me which area to expand.
