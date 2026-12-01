// FlowSpace SPA: client-side routing with the History API.
const app = document.getElementById("app");
const nav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");
const knownRoutes = ["/", "/features", "/about", "/contact"];

const featureCards = [
  ["✦", "Clear priorities", "Turn a busy list into a focused plan. Keep the important work visible and the next step obvious."],
  ["◷", "Calm collaboration", "Bring conversations and shared work into one simple space, without adding more noise."],
  ["↗", "Visible progress", "See what is moving, what is complete, and where your attention will make the biggest difference."]
];

function homePage() {
  return `<section class="route-view">
    <div class="hero">
      <div>
        <span class="eyebrow">Make room for meaningful work</span>
        <h1>Less busywork.<br>More <em>brilliant</em> work.</h1>
        <p class="lead">kukuSpace is a simple workspace concept that helps people bring their plans, priorities and progress together — so good work feels a little easier.</p>
        <div class="hero-actions"><a class="button" href="/features" data-link>Explore features <span>↗</span></a><a class="text-link" href="/about" data-link>How it works <span>→</span></a></div>
      </div>
      <div class="hero-visual" aria-label="Illustration of a task dashboard">
        <div class="visual-card"><div class="dashboard">
          <div class="dash-head"><span>YOUR OVERVIEW</span><span>MON, 09:41</span></div>
          <div class="dash-title">Good morning, kuku ☀</div><div class="dash-sub">A little progress adds up.</div>
          <div class="progress"><span></span></div>
          <div class="task"><span class="check">✓</span> Plan the weekly priorities <small>Done</small></div>
          <div class="task"><span class="check">✓</span> Review project updates <small>Done</small></div>
          <div class="task"><span class="check">•</span> Share the team brief <small>Next</small></div>
        </div><div class="float-pill"><strong>72%</strong>weekly progress</div></div>
      </div>
    </div>
    <div class="section-heading"><span class="eyebrow">A better way to work</span><h2>Everything in its right place.</h2><p>Thoughtful tools and a calmer experience help you move from intention to action.</p></div>
    <div class="feature-grid">${featureCards.map(card => `<article class="feature-card"><div class="icon-box">${card[0]}</div><h3>${card[1]}</h3><p>${card[2]}</p></article>`).join("")}</div>
    <div class="cta-band"><div><h2>Ready to find your flow?</h2><p>Tell us what a better workday looks like for you.</p></div><a class="button" href="/contact" data-link>Get in touch ↗</a></div>
  </section>`;
}

function featuresPage() {
  return `<section class="route-view"><div class="page-intro"><span class="eyebrow">What you can do</span><h1>Small features.<br><em>Big momentum.</em></h1><p>FlowSpace brings the essentials together in a clean, friendly interface. This demo showcases how a multi-section experience can work as one single-page application.</p></div>
    <div class="feature-grid">${featureCards.map(card => `<article class="feature-card"><div class="icon-box">${card[0]}</div><h3>${card[1]}</h3><p>${card[2]}</p></article>`).join("")}
    <article class="feature-card"><div class="icon-box">⌘</div><h3>Simple navigation</h3><p>Move between views instantly while the browser URL updates to match your current location.</p></article>
    <article class="feature-card"><div class="icon-box">♡</div><h3>Human by design</h3><p>Readable layouts, clear labels and responsive components make the experience comfortable to use.</p></article>
    <article class="feature-card"><div class="icon-box">↻</div><h3>One-page flow</h3><p>Content is rendered dynamically in a shared container without requesting a full page reload.</p></article></div></section>`;
}

function aboutPage() {
  return `<section class="route-view"><div class="page-intro"><span class="eyebrow">A little about us</span><h1>Work should feel<br><em>more human.</em></h1><p>FlowSpace is a fictional productivity brand created for this Single Page Application assignment. Its purpose is to demonstrate client-side routing, reusable page templates and accessible navigation using plain HTML, CSS and JavaScript.</p></div>
    <div class="stats-grid"><article class="stat-card"><strong>01</strong><span>Shared HTML entry point</span></article><article class="stat-card"><strong>04</strong><span>Client-side application routes</span></article><article class="stat-card"><strong>0</strong><span>Framework dependencies</span></article></div>
    <div class="section-heading" style="margin-top:65px"><span class="eyebrow">Our principles</span><h2>Clarity over complexity.</h2><p>The interface is built around three ideas: keep navigation predictable, make content easy to scan, and give feedback whenever a user takes an action.</p></div>
    <div class="value-grid"><article class="content-card"><h3>Keep it simple</h3><p>Use familiar patterns and avoid unnecessary interface elements.</p></article><article class="content-card"><h3>Make it responsive</h3><p>Adapt the layout for desktop, tablet and mobile screen sizes.</p></article><article class="content-card"><h3>Respect the user</h3><p>Support keyboard navigation, visible focus and clear form feedback.</p></article></div></section>`;
}

function contactPage() {
  return `<section class="route-view"><div class="page-intro"><span class="eyebrow">Start a conversation</span><h1>Let's make good<br><em>things happen.</em></h1><p>Have an idea or a question? Send a message using the demo form below.</p></div>
    <div class="contact-layout"><div class="contact-copy"><h2>We'd love to hear from you.</h2><p>This is a front-end demonstration. The form validates the required fields and displays an on-page confirmation; it does not send data to a server.</p><p><strong>Typical response time</strong><br>Within 1–2 working days</p></div>
    <form class="contact-form" id="contactForm" novalidate><div class="field"><label for="name">Your name</label><input id="name" name="name" type="text" placeholder="e.g. Alex Morgan" required minlength="2"></div>
    <div class="field"><label for="email">Email address</label><input id="email" name="email" type="email" placeholder="you@example.com" required></div>
    <div class="field"><label for="message">Message</label><textarea id="message" name="message" placeholder="Tell us a little about your idea…" required minlength="10"></textarea></div>
    <button class="button" type="submit">Send message ↗</button><p class="form-message" id="formMessage" role="status" aria-live="polite"></p></form></div></section>`;
}

const pages = {"/": homePage, "/features": featuresPage, "/about": aboutPage, "/contact": contactPage};

function normalizePath(path) {
  if (!path || path === "/" || path.endsWith("/index.html")) {
    return "/";
  }

  return path.length > 1
    ? path.replace(/\/$/, "")
    : path;
}
function render(path, addHistory = false) {
  const route = normalizePath(path);
  const page = pages[route];
  if (addHistory) history.pushState({ route }, "", route);
  app.setAttribute("aria-busy", "true");
  app.innerHTML = page ? page() : `<section class="route-view not-found"><strong>404</strong><h2>That page wandered off.</h2><p class="lead" style="margin:0 auto 24px">The page you are looking for does not exist.</p><a class="button" href="/" data-link>Back to home</a></section>`;
  app.setAttribute("aria-busy", "false");
  document.title = `${route === "/" ? "Home" : route.slice(1).replace(/^./, c => c.toUpperCase())} | FlowSpace`;
  document.querySelectorAll("[data-route]").forEach(link => {
    const active = link.dataset.route === route;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  app.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", event => {
  const link = event.target.closest("a[data-link]");
  if (!link) return;
  const target = new URL(link.href, window.location.origin);
  if (target.origin !== window.location.origin || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  render(target.pathname, true);
});

window.addEventListener("popstate", () => render(window.location.pathname));

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.addEventListener("submit", event => {
  if (event.target.id !== "contactForm") return;
  event.preventDefault();
  const form = event.target;
  const message = document.getElementById("formMessage");
  if (!form.checkValidity()) {
    message.textContent = "Please complete all fields with valid information.";
    form.reportValidity();
    return;
  }
  message.textContent = `Thanks, ${form.elements.name.value.trim()}! Your demo message is ready.`;
  form.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
render(window.location.pathname);
