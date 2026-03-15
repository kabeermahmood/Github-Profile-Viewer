# GitHub Profile Viewer

A clean, responsive web application that lets you search for any GitHub user and view their profile information and recent repositories — built with **vanilla JavaScript** only.

## Features

- Search any GitHub username via the public GitHub API
- Displays avatar, name, username, bio, location, repo count, followers, and following
- Lists the 6 most recently updated repositories with name, description, language, and star count
- Repo names link directly to the GitHub repository
- Friendly error messages for invalid usernames and network errors
- Loading spinner while fetching data
- Search via button click or pressing Enter
- Fully responsive — works on desktop and mobile
- Code organized into ES6 modules (`api.js`, `dom.js`, `app.js`)

## Project Structure

```
github-profile-viewer/
├── index.html
├── style.css
├── js/
│   ├── app.js        (main entry point — event listeners)
│   ├── api.js        (all fetch/API functions)
│   └── dom.js        (all DOM manipulation)
└── README.md
```

## APIs Used

| Endpoint | Purpose |
|----------|---------|
| `GET /users/{username}` | Fetch user profile data |
| `GET /users/{username}/repos?sort=updated&per_page=6` | Fetch 6 most recent repos |

Base URL: `https://api.github.com`

## How to Run

1. Clone this repository.
2. Open `index.html` in a modern browser.
   > **Note:** ES6 modules require a server. You can use the VS Code **Live Server** extension, or run `npx serve .` in the project directory.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6 Modules)
