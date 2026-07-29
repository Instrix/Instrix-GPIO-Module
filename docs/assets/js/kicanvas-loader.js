// Loads KiCanvas as a real <script type="module"> appended to <head>.
//
// Why this file exists instead of a plain <script> tag in the markdown page:
// mkdocs-material's `navigation.instant` feature (enabled in mkdocs.yml) does SPA-style
// page transitions — it swaps in the new page's body content via fetch + DOM injection
// rather than a full page load. Browsers do not execute <script> tags that arrive via
// innerHTML/DOM injection, only ones present at initial page load or ones inserted via
// createElement()+appendChild(), like this one. A script tag written directly in the
// schematic-viewer.md content would silently never run when a user navigates there via
// the site nav (only work on a hard refresh) — this file is loaded via mkdocs.yml's
// `extra_javascript`, which lands in <head> and persists across instant-nav transitions,
// so it only needs to run once per session regardless of how the user got to the page.
if (!customElements.get("kicanvas-embed")) {
	const s = document.createElement("script");
	s.type = "module";
	s.src = "https://kicanvas.org/kicanvas/kicanvas.js";
	document.head.appendChild(s);
}
