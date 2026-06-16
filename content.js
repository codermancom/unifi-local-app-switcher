(() => {
  "use strict";

  // Your consoles, in the LEFT-TO-RIGHT order you want tabs to appear on every
  // console. The script injects a tab for each console other than the current
  // one, cloning the native app link for identical styling, then enforces order.
  const CONSOLES = [
    { app: "network", label: "Network", host: "192.168.1.1", path: "/network/", logo: UOS_LOGOS.network },
    { app: "protect", label: "Protect", host: "192.168.8.1", path: "/protect/", logo: UOS_LOGOS.protect }
  ];

  const MARK = "uos-injected-applink";
  const TEMPLATE = 'a[data-testid^="applink-site-"]';

  const orderOf = app => {
    const i = CONSOLES.findIndex(c => c.app === app);
    return i < 0 ? 999 : i;
  };
  const appOf = el => (el.dataset.testid || "").replace("applink-site-", "");

  function inject() {
    const sample = document.querySelector(TEMPLATE + ":not(." + MARK + ")");
    if (!sample) return;
    const nav = sample.parentElement;

    for (const c of CONSOLES) {
      if (c.host === location.host) continue;                    // native current app
      const testid = "applink-site-" + c.app;
      if (nav.querySelector('[data-testid="' + testid + '"]')) continue;

      const link = sample.cloneNode(true);            // inherit exact native classes
      link.classList.add(MARK);
      link.setAttribute("href", "https://" + c.host + c.path);
      link.setAttribute("title", c.label);
      link.setAttribute("aria-label", c.label);
      link.setAttribute("data-testid", testid);
      link.removeAttribute("aria-current");           // this isn't the active app
      // link.setAttribute("target", "_blank");        // uncomment to open in a new tab

      const svg = link.querySelector("svg");           // swap just the logo glyph
      if (svg && c.logo) svg.outerHTML = c.logo;
      const title = link.querySelector(".title");      // .title sibling stays intact
      if (title) title.textContent = c.label;

      nav.appendChild(link);
    }

    // Consistent left-to-right order across consoles. Idempotent: only touches
    // the DOM when the order is actually wrong, so it won't loop the observer.
    const links = [...nav.querySelectorAll('a[data-testid^="applink-site-"]')];
    const sorted = [...links].sort((a, b) => orderOf(appOf(a)) - orderOf(appOf(b)));
    if (!links.every((l, i) => l === sorted[i])) sorted.forEach(l => nav.appendChild(l));
  }

  inject();
  new MutationObserver(inject).observe(document.documentElement, { childList: true, subtree: true });
})();