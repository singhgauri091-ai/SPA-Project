# FlowSpace — Single Page Application

A responsive SPA demo built with **HTML, CSS and vanilla JavaScript**. It uses the browser History API to change routes and render page content without a full page reload.

## Folder structure
```text
flowspace_spa_project/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── report/
│   └── technical_report.pdf
└── README.md
```

## Run the project
1. Extract the ZIP file.
2. Open the folder in VS Code.
3. Start a local server (recommended): install the **Live Server** extension, right-click `index.html`, then select **Open with Live Server**.
4. Use the navigation links to visit Home, Features, About and Contact.

You can also use another local static server. A server is recommended so direct route refreshes can be configured to fall back to `index.html`. If deploying to a static host, enable its SPA fallback/rewrite rule for `/index.html`.

## SPA features
- Client-side routing with `history.pushState()`.
- Back/forward navigation with the `popstate` event.
- Dynamic DOM rendering in the `#app` container.
- Active navigation state and page-specific document titles.
- Responsive mobile navigation.
- Animated route entry and smooth scroll-to-top.
- Contact form validation and inline confirmation (demo only; no backend submission).
- A custom 404 view for unknown routes.

## Notes
This is a front-end-only educational simulation. The contact form does not transmit or store personal data. No framework or build step is required.
