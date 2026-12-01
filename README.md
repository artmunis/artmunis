# MUNIS — 3D Artist & Motion Designer

Static, responsive portfolio prepared for free GitHub Pages hosting. No paid hosting, domain, framework, build process, analytics, or backend.

## Included
- `index.html` — page structure and copy
- `style.css` — responsive visual design
- `script.js` — English/Russian switch, project filters, mobile navigation
- `assets/` — place your own project images and videos here

## Publish for free
1. Create a **public** GitHub repository named exactly `YOUR-USERNAME.github.io`.
2. Upload the *contents* of this folder into the repository root.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. GitHub will publish the site at `https://YOUR-USERNAME.github.io`.

## Before launch
- Replace the six CSS-generated project previews with actual renders/videos and accurate project titles.
- Check all social links and the location line.
- The abstract visuals are design placeholders, not presented as completed client work.

## Add a project image
Place an image in `assets/`, then use this inside the relevant `.visual` container:

```html
<img class="project-image" src="assets/project-name.jpg" alt="Project description">
```

Add this CSS rule:

```css
.project-image { width: 100%; height: 100%; object-fit: cover; display: block; }
```

Google Fonts are loaded externally; if unavailable, the site falls back to system fonts. The site itself is static and requires no external service to run.
