// Builds the KiCanvas viewer programmatically instead of writing static
// <kicanvas-embed>/<kicanvas-source> markup in the page.
//
// Two problems with static markup on this site:
// 1. mkdocs-material's `navigation.instant` (enabled in mkdocs.yml) does SPA-style page
//    transitions, re-rendering content via DOM patching rather than a full page load.
//    A plain <script> tag written into a markdown page never executes when arrived at
//    that way (browsers only run <script> tags present at real page load, or ones
//    inserted via createElement()+appendChild(), not ones patched into the DOM some
//    other way) — the earlier version of this file only worked on a hard refresh.
// 2. KiCanvas's <kicanvas-embed> reads its <kicanvas-source> children at custom-element
//    upgrade time. If it upgrades before the DOM patch has finished attaching all the
//    child nodes (a real risk with any DOM-diffing navigation), it sees zero sources —
//    "No valid sources specified" in the console, even though the markup looks correct
//    in the final rendered HTML.
//
// Fix for both: wait for KiCanvas's module to load, then build the whole
// <kicanvas-embed> + its <kicanvas-source> children in memory and attach it to the
// page in one shot — never rely on the parser/patcher to hand it children after the
// fact. Re-run via document$ (mkdocs-material's documented hook for "after every page
// render, including instant-nav'd ones") rather than a one-shot DOMContentLoaded.

async function initKiCanvas() {
	const mount = document.getElementById("kicanvas-mount");
	if (!mount || mount.dataset.kicanvasInit) return;
	mount.dataset.kicanvasInit = "1";

	await import("https://kicanvas.org/kicanvas/kicanvas.js");

	const sources = JSON.parse(mount.dataset.sources);
	const embed = document.createElement("kicanvas-embed");
	embed.setAttribute("controls", "full");
	embed.style.display = "block";
	embed.style.height = "80vh";
	for (const src of sources) {
		const source = document.createElement("kicanvas-source");
		source.setAttribute("src", src);
		embed.appendChild(source);
	}
	mount.appendChild(embed);
}

if (window.document$) {
	// mkdocs-material's RxJS observable: fires on initial load and after every
	// instant-navigation content swap.
	document$.subscribe(initKiCanvas);
} else {
	document.addEventListener("DOMContentLoaded", initKiCanvas);
}
