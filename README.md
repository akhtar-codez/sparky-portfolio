# Sparky · Akhtar Hussain Shah

[Visit my portfolio](https://akhtar-codez.vercel.app/) · [Music Corner](https://akhtar-codez.vercel.app/music/) · [Play Ash Orbit](https://akhtar-codez.vercel.app/ash-orbit.html)

I build backend systems and work on applied AI. This portfolio gives visitors a few ways to explore my projects, ask Sparky a question, and take a break with a game.

![Portfolio home](docs/home.jpg)

## Try it

- Press **Ctrl + K** for quick navigation. Type **sparky** outside a text field for a surprise.
- Switch themes, try Retro Mode, or hunt for achievements.
- Play Ash Orbit in the browser or spin a record in Music Corner. The vinyl queue plays on the site. Spotify picks open on Spotify.

![Music Corner](docs/music.jpg)

## Run locally

Use Node.js 24 and Python 3. The build uses only Node’s built-in modules.

```sh
node build.cjs
python -m http.server 8000 --bind 127.0.0.1 --directory public
```

Open [localhost:8000](http://localhost:8000). Serve from the site root so feature pages can resolve their assets.

## How it works

The browser runs HTML, CSS and JavaScript. The build validates the original files against `base.json`, generates SVG project covers, and assembles the home and feature pages in `public/`. Run the build again after editing source files. When deliberately changing a file listed in the manifest, review the change and update its checksum too. Keep generated output out of Git.

Vercel reads the build command and output directory from `vercel.json`. Use `develop` for changes and review previews before merging to `main` for production.
