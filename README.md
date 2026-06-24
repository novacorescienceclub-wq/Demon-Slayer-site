# Kimetsu Fan Hub — Demon Slayer Fan Site

A dark, anime-themed, single-page fan site for *Demon Slayer: Kimetsu no Yaiba*,
built with plain HTML, CSS, and JavaScript (no frameworks, no build tools).

This is a **fan-made, non-commercial tribute project**. It is not affiliated with
or endorsed by Koyoharu Gotouge, Shueisha, Ufotable, or Aniplex. All character
names and references belong to their original copyright holders.

---

## 📁 Project Structure

```
demon-slayer-site/
├── index.html              ← the main page (structure/content)
├── style.css                ← all styling (colors, layout, animations)
├── script.js                 ← all interactivity (menu, lightbox, login demo, etc.)
└── images/
    ├── hero-bg.jpg                  ← full-screen background image
    ├── characters/
    │   ├── tanjiro.jpg
    │   ├── nezuko.jpg
    │   ├── zenitsu.jpg
    │   ├── inosuke.jpg
    │   ├── rengoku.jpg
    │   └── giyu.jpg
    ├── episodes/
    │   ├── ep1.jpg
    │   ├── ep19.jpg
    │   ├── mugen-train.jpg
    │   └── entertainment-district.jpg
    └── gallery/
        ├── gallery-1.jpg
        ├── gallery-2.jpg
        ├── ... up to gallery-8.jpg
```

All image paths are already wired up in `index.html` — you just need to drop
files with matching names into the right folders (Step 2 below).

---

## 🪜 Step-by-Step Setup Guide

### 1. Create the project folder

1. On your computer, create a new folder named `demon-slayer-site` (or any name you like).
2. Inside it, create three files: `index.html`, `style.css`, and `script.js`, and paste in
   the corresponding code from this project.
3. Inside the same folder, create an `images` folder, and inside *that*, create three more
   folders: `characters`, `episodes`, and `gallery`. (Or just unzip/copy this whole project —
   the folders are already created for you.)

Your folder should match the structure shown above.

### 2. Where to save image files

- **Hero background** → save as `images/hero-bg.jpg` (a wide, landscape image works best —
  ideally 1920×1080px or larger).
- **Character portraits** → save into `images/characters/`, named exactly:
  `tanjiro.jpg`, `nezuko.jpg`, `zenitsu.jpg`, `inosuke.jpg`, `rengoku.jpg`, `giyu.jpg`
  (portrait orientation, around 600×800px looks best).
- **Episode thumbnails** → save into `images/episodes/`, named exactly:
  `ep1.jpg`, `ep19.jpg`, `mugen-train.jpg`, `entertainment-district.jpg`
  (landscape/16:9 thumbnails, around 480×270px).
- **Gallery images** → save into `images/gallery/`, named `gallery-1.jpg` through
  `gallery-8.jpg` (any size/orientation works — the grid will crop them nicely).

> 💡 Each image subfolder contains a small `PUT_IMAGES_HERE.txt` file listing exactly
> which filenames are expected — delete those `.txt` files once you've added your own images.

**Where to get images:** use your own fan art, screenshots you're personally licensed to use,
or royalty-free stock photos with a similar dark/fantasy aesthetic. Avoid using official
copyrighted artwork if you plan to publish this site publicly.

### 3. How to link images in HTML

The images are already linked in `index.html` using relative paths — meaning the path
is written *relative to where index.html lives*. For example:

```html
<img src="images/characters/tanjiro.jpg" alt="Tanjiro Kamado" class="card-image" />
```

This tells the browser: "starting from this HTML file's folder, go into `images`, then
`characters`, then load `tanjiro.jpg`." As long as your filenames and folders match exactly
(including lowercase letters and the `.jpg` extension), the images will appear automatically —
**no code changes needed.**

If you want to use `.png` or `.webp` files instead of `.jpg`, just update the file extension
in the `src=""` attribute to match, e.g. `tanjiro.png`.

The hero background image is linked slightly differently, as an inline CSS style in HTML:

```html
<div class="hero-bg" style="background-image: url('images/hero-bg.jpg');"></div>
```

Same idea — just replace the filename if you rename your image.

### 4. How to run the site locally

You don't need any special software:

1. Open the `demon-slayer-site` folder on your computer.
2. Double-click `index.html`. It will open directly in your default web browser.
3. That's it — the site is now running locally! Any time you edit and save `style.css`
   or `script.js`, just refresh the browser tab to see your changes.

*(Optional but recommended: if you're using a code editor like VS Code, install the
"Live Server" extension and click "Go Live" — this auto-refreshes the browser every
time you save a file.)*

### 5. How to customize the website later

- **Change colors:** open `style.css` and look at the `:root { ... }` block near the top.
  Editing the `--color-accent` value (currently red, `#e0382c`) instantly re-themes buttons,
  links, glows, and tags across the whole site.
- **Add a new character card:** in `index.html`, find the `<div class="character-grid">`
  section, copy one entire `<div class="card">...</div>` block, paste it below the others,
  and edit the name, description, image path, and breathing-style tag.
- **Add a new episode:** copy one `<div class="episode-row">...</div>` block inside
  `<div class="episode-list">` and edit its text/image.
- **Add more gallery images:** add more `<img class="gallery-img" ...>` tags inside
  `<div class="gallery-grid">`, following the same `gallery-9.jpg`, `gallery-10.jpg` naming
  pattern (and save matching files into `images/gallery/`).
- **Change fonts:** the site uses Google Fonts "Cinzel" (headings) and "Poppins" (body text),
  loaded via a `<link>` tag at the top of `index.html`. Swap in any other Google Font name
  there and in the `--font-heading` / `--font-body` variables in `style.css`.
- **Edit the navbar links:** the menu items live inside `<nav class="nav-links">` in
  `index.html` — add, remove, or rename `<a>` tags there, just make sure the `href="#id"`
  matches a real section `id` on the page (e.g. `id="characters"`).
- **Connect the login form to a real backend:** right now, `script.js` Section 7 just shows
  a demo message. Replace that logic with a `fetch()` call to your own server/API once you
  build one — the rest of the site doesn't depend on this.

Have fun customizing — and stay sharp, slayer! 🔥
