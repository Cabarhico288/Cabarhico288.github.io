# Rhico Pono Cabañero's Portfolio

## Open it in VS Code

1. Unzip the download, then use **File → Open Folder** in VS Code to open the portfolio folder.
2. To preview the site, open `index.html` in your browser. You can also install the optional **Live Server** extension, right-click `index.html` in VS Code, and choose **Open with Live Server** to refresh the preview automatically as you save.

The site runs directly from the folder and needs no build step.

## Edit the site

- `index.html` contains the page content, section headings, and contact links.
- `styles.css` controls colors, typography, responsive layouts, and animations.
- `script.js` controls the interactive effects. Motion adjusts to your system’s **Reduce motion** setting.
- `assets/` holds the files used by the page. Keep it alongside the HTML file when moving the portfolio.

## Add a project

The Projects section has space for the work you choose. In `index.html`, find `id="projects"` and replace the comment below the heading with an entry like this:

```html
<article>
  <h3>Project name</h3>
  <p>Describe what you built, who it was for, and your contribution.</p>
  <a href="https://example.com">View the project</a>
</article>
```

Replace the example text and link with your own, or remove the link if the project is private. Add one `<article>` per project, then save and review the page in your browser.
