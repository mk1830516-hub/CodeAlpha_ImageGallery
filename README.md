# CodeAlpha_ImageGallery

**Ammara's Uni Life Gallery** is a responsive image gallery built for **Task 1 (Image Gallery)** of the CodeAlpha Frontend Development Internship.

**Live demo:** https://mk1830516-hub.github.io/CodeAlpha_ImageGallery/

## About

The gallery shows my university life, my projects and pictures from my LinkedIn posts. Photos are grouped into albums, and every photo opens in a full-screen viewer.

## Features

### Task requirements
- Image gallery built with HTML and CSS layout
- JavaScript navigation: next/previous buttons and a lightbox view
- Hover effects and smooth transitions
- Responsive design for phones, tablets and desktops
- Bonus: albums (categories) and filters

### Extra features
- LinkedIn-style profile header with About, Experience, Education and Contact sections
- Sticky navigation with album tabs that highlight as you scroll
- Search, sorting (A to Z, Z to A) and a Favorites filter (saved in the browser)
- Photo viewer with thumbnails, zoom, slideshow, fullscreen, download and copy link
- Keyboard shortcuts: left/right arrows, Space (slideshow), F (favorite), Esc (close)
- Swipe gestures on touch screens
- Dark and light mode, scroll progress bar and back-to-top button
- All photos shown at the same size
- Photos that are not uploaded yet are skipped automatically

## Project structure

```
CodeAlpha_ImageGallery/
├── index.html      page structure
├── style.css       design, layout and responsive rules
├── script.js       gallery logic and your photo list
├── README.md
└── images/         your photos (photo1.jpeg, photo2.jpeg, ...)
```

## How to add photos

1. Put your pictures in the `images/` folder and name them `photo1.jpeg`, `photo2.jpeg` and so on.
2. Open `script.js` and find the `ALBUMS` list.
3. Add the file name to an album:

```js
"images/photo3.jpeg",
```

4. To give a photo its own title, description or project link:

```js
["images/photo12.jpeg", "Project", "Short description of the photo.", "https://github.com/..."],
```

Current album layout:

| Album | Photos |
|---|---|
| Uni Life | `photo1` to `photo10` |
| Projects | `photo11` to `photo20` |
| LinkedIn | `photo21` to `photo25` |

Optional profile picture: `images/profile.jpeg` (or `.png`).

## Edit your profile

Change the `PROFILE` block at the top of `script.js` (name, headline, university, email, LinkedIn, skills, experience, education).

## Run locally

No build step is needed. Download the project and open `index.html` in a browser, keeping the `images` folder next to it.

## Deploy

1. Push the project to a GitHub repository named `CodeAlpha_ImageGallery`.
2. Open Settings, then Pages.
3. Choose Deploy from a branch, select `main` and `/ (root)`, then Save.

## Built with

HTML5, CSS3 and vanilla JavaScript. No frameworks or libraries.

## Author

**Ammara**, Computer Science student, Jinnah University for Women, Karachi.

- LinkedIn: https://www.linkedin.com/in/ammara-m-nadeem-679668385
- GitHub: https://github.com/mk1830516-hub

Made during the **CodeAlpha** Frontend Development Internship.
