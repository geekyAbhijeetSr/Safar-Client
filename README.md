<div id="top" align="center">
  <img src="public/android-chrome-192x192.png" alt="Safar logo" width="84" height="84" />
  <h1>Safar Client</h1>

  <p>
    <strong>React frontend for Safar</strong> — a location-tagged photo-sharing social media application.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-18.2-61DAFB?style=flat-square&logo=react&logoColor=0C1739" alt="React 18.2" />
    <img src="https://img.shields.io/badge/Redux_Toolkit-1.9-764ABC?style=flat-square&logo=redux&logoColor=white" alt="Redux Toolkit 1.9" />
    <img src="https://img.shields.io/badge/Material_UI-5.10-0071d8?style=flat-square&logo=mui&logoColor=white" alt="Material UI 5.10" />
    <img src="https://img.shields.io/badge/React_Router-6.4-CA4245?style=flat-square&logo=reactrouter&logoColor=white" alt="React Router 6.4" />
    <img src="https://img.shields.io/badge/Formik_+_Yup-Forms-0C1739?style=flat-square" alt="Formik and Yup" />
    <img src="https://img.shields.io/badge/Netlify-SPA_Ready-00C7B7?style=flat-square&logo=netlify&logoColor=white" alt="Netlify SPA Ready" />
  </p>

  <p>
    <a href="#features">Features</a> &bull;
    <a href="#theme-palette">Theme Palette</a> &bull;
    <a href="#architecture">Architecture</a> &bull;
    <a href="#application-routes">Routes</a> &bull;
    <a href="#getting-started">Getting Started</a> &bull;
    <a href="#deployment-netlify">Deployment</a> &bull;
    <a href="https://github.com/geekyAbhijeetSr/Safar-Rest-API">Backend Repo &rarr;</a>
  </p>
</div>

<br />

## Features

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Auth &amp; Sessions</strong><br />
      Sign up, log in with username or email, "Remember me" persistence (<code>localStorage</code> vs <code>sessionStorage</code>), automatic token renewal on <code>/</code>, demo autofill (<code>?demo=true</code>), and Lottie-animated password reset.
    </td>
    <td width="50%" valign="top">
      <strong>Infinite Feeds</strong><br />
      Global, Following, Saved, and user profile feeds powered by native <code>IntersectionObserver</code> infinite scrolling with skeleton loaders.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>3-Step Upload &amp; Crop</strong><br />
      Crop (<code>1:1</code>, <code>4:5</code>, or <code>16:9</code> with zoom) &rarr; preview &rarr; location &amp; caption, plus editing, deletion, optimistic likes/saves with compact counters, and relative timestamps.
    </td>
    <td width="50%" valign="top">
      <strong>Profiles &amp; Search</strong><br />
      Profile cards with expandable avatar and banner modals, follow/unfollow actions, and debounced navbar search with paginated results.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Settings &amp; Themes</strong><br />
      Edit profile with circular <code>1:1</code> avatar and <code>3:1</code> banner croppers, change password, and switch between persistent Light and Dark themes.
    </td>
    <td width="50%" valign="top">
      <strong>Responsive UX</strong><br />
      Material UI 5 layout with a sticky desktop sidebar, mobile bottom navigation bar, hide-on-scroll top bar, <code>react-hot-toast</code> feedback, and Formik + Yup validation.
    </td>
  </tr>
</table>

---

## Theme Palette

Defined in [ThemeHandler.jsx](src/ThemeHandler.jsx) and persisted in `localStorage`:

| Mode | Palette Swatches |
| :---: | :--- |
| **Light** | ![Primary](https://img.shields.io/badge/Primary-%230071d8-0071d8?style=flat-square) ![Secondary](https://img.shields.io/badge/Secondary-%230C1739-0C1739?style=flat-square) ![Canvas](https://img.shields.io/badge/Canvas-%23eef0f4-eef0f4?style=flat-square) ![Surface](https://img.shields.io/badge/Surface-%23ffffff-ffffff?style=flat-square) |
| **Dark** | ![Primary](https://img.shields.io/badge/Primary-%2366b5ff-66b5ff?style=flat-square) ![Surface](https://img.shields.io/badge/Surface-%23001529-001529?style=flat-square) ![Canvas](https://img.shields.io/badge/Canvas-%23000b14-000b14?style=flat-square) |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Core** | React 18, Create React App (`react-scripts` `5.0.1`), React Router 6 |
| **State Management** | Redux Toolkit, React Redux (`auth`, `post`, `search_result`, `theme` slices) |
| **UI & Media** | Material UI 5 (`@mui/material`, `@mui/icons-material`, Emotion), `react-easy-crop`, `@lottiefiles/react-lottie-player`, `react-hot-toast` |
| **Forms & Validation** | Formik, Yup |
| **Hosting Config** | Netlify (`netlify.toml` SPA fallback redirect) |

---

## Architecture

```mermaid
%%{init: {'theme': 'base', 'themeVariables': { 'primaryColor': '#0C1739', 'primaryTextColor': '#ffffff', 'primaryBorderColor': '#66b5ff', 'lineColor': '#0071d8', 'secondaryColor': '#eef0f4', 'secondaryTextColor': '#0C1739', 'tertiaryColor': '#f6f8fb', 'tertiaryBorderColor': '#c5d6eb', 'tertiaryTextColor': '#0C1739', 'fontFamily': 'Segoe UI, -apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif' }}}%%
flowchart LR
    subgraph UI ["UI Layer"]
        Pages["Pages & Components<br/>(MUI 5 · Formik · Cropper)"]
    end

    subgraph State ["State & Services"]
        Store["Redux Toolkit Store<br/>(auth · post · search_result · theme)"]
        Services["Fetch Service Layer<br/>(auth / post / search)"]
        Storage["Browser Storage<br/>(localStorage / sessionStorage)"]
    end

    subgraph Backend ["Backend"]
        API["Safar-Rest-API<br/>(Cookie JWT)"]
    end

    Pages --> Store --> Services -->|"credentials: include"| API
    Store <--> Storage
```

<details>
<summary><strong>View Project Structure</strong></summary>

```text
Safar-Client/
├── netlify.toml                     # SPA fallback redirect (/* -> /index.html, 200)
├── package.json
├── public/                          # index.html, manifest.json, icons, static media
└── src/
    ├── App.jsx                      # Route configuration and Toaster setup
    ├── index.js                     # BrowserRouter, Redux Provider, ThemeHandler mount
    ├── index.css
    ├── ThemeHandler.jsx             # Dynamic MUI light/dark theme definition
    ├── assets/images/               # Static images used by auth screens
    ├── components/                  # Navbar, Sidebar, BottomNavbar, Post, modals, cropper, etc.
    ├── helper/
    │   ├── cropImage.js             # Canvas helper for react-easy-crop
    │   ├── relativeTime.js          # Relative timestamp formatter
    │   ├── ScrollToTop.jsx
    │   └── utils.js                 # debounce, requestJson, postJson
    ├── pages/                       # Route-level page components
    ├── redux/
    │   ├── store.js
    │   └── features/
    │       ├── auth-slice.js
    │       ├── post-slice.js
    │       ├── search-result-slice.js
    │       ├── theme-slice.js
    │       └── service/
    │           ├── auth-service.js
    │           ├── post-service.js
    │           └── search-result-service.js
    ├── shared/
    │   └── Layout.jsx               # Navbar, Sidebar/BottomNavbar, and route Outlet
    └── validations/                 # Yup schemas for forms
```

</details>

---

## Application Routes

| Route | Component | Access | Description |
| :--- | :--- | :---: | :--- |
| `/` | `GlobalFeedPage` | ![Protected](https://img.shields.io/badge/Protected-0071d8?style=flat-square) | Global feed with infinite scroll and token renewal for remembered sessions. |
| `/following` | `FollowingFeedPage` | ![Protected](https://img.shields.io/badge/Protected-0071d8?style=flat-square) | Feed of posts from followed users. |
| `/saved` | `SavedPage` | ![Protected](https://img.shields.io/badge/Protected-0071d8?style=flat-square) | Current user's bookmarked posts. |
| `/result?q=...` | `SearchResultPage` | ![Protected](https://img.shields.io/badge/Protected-0071d8?style=flat-square) | Paginated user search results driven by the navbar search input. |
| `/settings` | `SettingsPage` | ![Protected](https://img.shields.io/badge/Protected-0071d8?style=flat-square) | Settings menu. |
| `/settings/editprofile` | `EditProfilePage` | ![Protected](https://img.shields.io/badge/Protected-0071d8?style=flat-square) | Edit username, name, email, bio, avatar (`1:1`), and banner (`3:1`). |
| `/settings/changepassword` | `ChangePasswordPage` | ![Protected](https://img.shields.io/badge/Protected-0071d8?style=flat-square) | Change password for the signed-in user. |
| `/settings/changetheme` | `ChangeThemePage` | ![Protected](https://img.shields.io/badge/Protected-0071d8?style=flat-square) | Switch between Light and Dark themes. |
| `/:username` | `ProfilePage` | ![Protected](https://img.shields.io/badge/Protected-0071d8?style=flat-square) | User profile card and post feed. |
| `/accounts/login` | `LoginPage` | ![Logged-out](https://img.shields.io/badge/Logged--out-0C1739?style=flat-square) | Sign-in form; supports `?demo=true` to autofill demo credentials. |
| `/accounts/signup` | `SignUpPage` | ![Logged-out](https://img.shields.io/badge/Logged--out-0C1739?style=flat-square) | New account registration. |
| `/forgot-password` | `ForgotPasswordPage` | ![Logged-out](https://img.shields.io/badge/Logged--out-0C1739?style=flat-square) | Request a password-reset email link. |
| `/reset-password?token=...` | `ResetPasswordPage` | ![Logged-out](https://img.shields.io/badge/Logged--out-0C1739?style=flat-square) | Verify reset token and set a new password. |
| `*` | Redirect | ![Any](https://img.shields.io/badge/Any-607D8B?style=flat-square) | Navigates back to `/`. |

---

## Getting Started

### Prerequisites

- **Node.js** and npm
- A running [Safar-Rest-API](https://github.com/geekyAbhijeetSr/Safar-Rest-API) instance with `ALLOWED_ORIGIN` pointing to your client URL (for example, `http://localhost:3000`)

### Installation

```bash
git clone https://github.com/geekyAbhijeetSr/Safar-Client.git
cd Safar-Client
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

| Variable | Status | Description |
| :--- | :--- | :--- |
| `REACT_APP_API_URL` | **Required** | Base URL of `Safar-Rest-API` without a trailing slash (e.g., `http://localhost:5000`). |
| `REACT_APP_DEMO_USER_ID` | Optional | Demo username or email prefilled when visiting `/accounts/login?demo=true`. |
| `REACT_APP_DEMO_USER_PASS` | Optional | Demo password prefilled when visiting `/accounts/login?demo=true`. |

<details>
<summary><strong>Example <code>.env.local</code></strong></summary>

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_DEMO_USER_ID=
REACT_APP_DEMO_USER_PASS=
```

</details>

> [!TIP]
> Visiting `/accounts/login?demo=true` automatically populates the login form using `REACT_APP_DEMO_USER_ID` and `REACT_APP_DEMO_USER_PASS`.

### Available Scripts

| Script | Command | Description |
| :--- | :--- | :--- |
| `npm start` | `react-scripts start` | Starts the dev server at `http://localhost:3000` with hot reload. |
| `npm run build` | `react-scripts build` | Builds the production bundle into `build/`. |
| `npm test` | `react-scripts test` | Runs Jest / React Testing Library in interactive watch mode. |
| `npm run eject` | `react-scripts eject` | Ejects Create React App configuration (irreversible). |

---

## Deployment (Netlify)

This repository includes [netlify.toml](netlify.toml) to rewrite client-side routes to `index.html`:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
  force = false
```

- **Build command:** `npm run build`
- **Publish directory:** `build`
- **Environment variables:** Configure `REACT_APP_API_URL` (and optionally `REACT_APP_DEMO_USER_ID` / `REACT_APP_DEMO_USER_PASS`) in the Netlify dashboard.

> [!IMPORTANT]
> Serve both frontend and backend over **HTTPS** and set `ENV=production` and `ALLOWED_ORIGIN` to the deployed frontend URL on `Safar-Rest-API` so cross-origin session cookies work reliably.

---

<details>
<summary><strong>Notes &amp; Known Limitations</strong></summary>

- The **Report** item in the post action menu currently only closes the menu (no backend reporting endpoint exists).
- Client-side post validation (`src/validations/postFormValidation.js`) treats `caption` as optional (max 150 characters), whereas `Safar-Rest-API` requires a non-empty `caption`.
- Demo-account restrictions on the client check `user.username === 'johndoe'` (paired with `DEMO_USER_ID` enforcement on the API).
- `public/manifest.json` and `public/index.html` still contain default Create React App metadata (`short_name`, `name`, and `description`).

</details>

---

<div align="center">
  <p>
    <strong>Safar</strong> &bull;
    <a href="https://github.com/geekyAbhijeetSr/Safar-Rest-API">Safar-Rest-API</a> &bull;
    Built with React &amp; Material UI
  </p>
  <p>
    <a href="#top">&uarr; Back to top</a>
  </p>
</div>
