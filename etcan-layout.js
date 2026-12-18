(function () {
  const ROOT = ""; // Laisser vide pour pointer depuis la racine du site (/images/..., /#...)

  /* 1. Ajout automatique du favicon si absent */
  if (!document.querySelector('link[rel="icon"]')) {
    const iconLink = document.createElement("link");
    iconLink.rel = "icon";
    iconLink.type = "image/svg+xml";
    iconLink.href = `${ROOT}/images/logo-etcan.svg`;
    document.head.appendChild(iconLink);
  }

  /* 2. Styles autonomes du header, du footer et du menu mobile */
  const styleId = "etcan-shared-layout-styles";
  if (!document.getElementById(styleId)) {
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = `
      .etcan-topbar {
        position: sticky;
        top: 0;
        z-index: 50;
        background-color: rgba(251, 248, 241, 0.96);
        backdrop-filter: blur(8px);
        border-bottom: 1px solid #e6dfd1;
        font-family: "Plus Jakarta Sans", "Noto Naskh Arabic", system-ui, -apple-system, sans-serif;
      }

      .etcan-container {
        width: 100%;
        max-width: 1140px;
        margin: 0 auto;
        padding: 0 20px;
        box-sizing: border-box;
      }

      .etcan-topbar-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        min-height: 70px;
      }

      .etcan-brand {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        text-decoration: none;
        color: #0b3b28;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
      }

      .etcan-brand-img {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        object-fit: cover;
        border: 1px solid #e6dfd1;
        display: block;
      }

      .etcan-nav {
        display: flex;
        align-items: center;
        gap: 22px;
        font-size: 15px;
        font-weight: 500;
      }

      .etcan-nav a {
        text-decoration: none;
        color: #1d2621;
        transition: color 0.15s ease;
      }

      .etcan-nav a:hover {
        color: #0b3b28;
      }

      .etcan-menu-btn {
        display: none;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        border-radius: 10px;
        border: 1px solid #e6dfd1;
        background: #ffffff;
        color: #0b3b28;
        cursor: pointer;
      }

      .etcan-footer {
        border-top: 1px solid #e6dfd1;
        background-color: #fbf8f1;
        padding: 26px 0 34px;
        text-align: center;
        color: #4e5b53;
        font-size: 14.5px;
        font-family: "Plus Jakarta Sans", "Noto Naskh Arabic", system-ui, -apple-system, sans-serif;
      }

      .etcan-social {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 14px;
        margin-top: 12px;
        flex-wrap: wrap;
      }

      .etcan-social a {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: #0b3b28;
        text-decoration: none;
        font-weight: 600;
        font-size: 14px;
        padding: 6px 12px;
        border: 1px solid #e6dfd1;
        border-radius: 999px;
        background: #ffffff;
        transition: background-color 0.15s ease, color 0.15s ease;
      }

      .etcan-social a:hover {
        background: #0b3b28;
        color: #ffffff;
        border-color: #0b3b28;
      }

      @media (max-width: 760px) {
        .etcan-menu-btn {
          display: inline-flex;
        }

        .etcan-nav {
          display: none;
          position: absolute;
          top: 70px;
          left: 0;
          right: 0;
          background: #fbf8f1;
          border-bottom: 1px solid #e6dfd1;
          flex-direction: column;
          align-items: flex-start;
          padding: 16px 20px;
          gap: 14px;
        }

        .etcan-nav.is-open {
          display: flex;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* 3. Injection du header en haut du body */
  if (
    document.body &&
    !document.querySelector("header[data-etcan-header]") &&
    !document.querySelector(".topbar")
  ) {
    const header = document.createElement("header");
    header.className = "etcan-topbar";
    header.setAttribute("data-etcan-header", "true");
    header.innerHTML = `
      <div class="etcan-container etcan-topbar-inner">
        <a href="${ROOT}/" class="etcan-brand">
          <span>ETCAN ACADÉMIE</span>
          <img src="${ROOT}/images/logo-etcan.svg" alt="ETCAN Académie" class="etcan-brand-img" />
        </a>

        <button
          type="button"
          class="etcan-menu-btn"
          id="etcanMenuToggle"
          aria-label="Ouvrir ou fermer le menu"
          aria-expanded="false"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round" />
          </svg>
        </button>

        <nav class="etcan-nav" id="etcanNavLinks" aria-label="Navigation principale">
          <a href="${ROOT}/blog.html">Blog</a>
          <a href="${ROOT}/#parcours">Parcours</a>
          <a href="${ROOT}/#avantages">Pourquoi ETCAN</a>
          <a href="${ROOT}/#etapes">Comment démarrer</a>
          <a href="${ROOT}/temoignages.html">Témoignages</a>
          <a href="${ROOT}/contact.html">Contact</a>
          <a href="${ROOT}/#faq">FAQ</a>
          <a href="${ROOT}/#inscription">Inscription</a>
        </nav>
      </div>
    `;
    document.body.insertBefore(header, document.body.firstChild);

    const toggleBtn = header.querySelector("#etcanMenuToggle");
    const navMenu = header.querySelector("#etcanNavLinks");
    if (toggleBtn && navMenu) {
      toggleBtn.addEventListener("click", function () {
        const isOpen = navMenu.classList.toggle("is-open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  /* 4. Injection du footer en bas du body */
  let footer = document.querySelector("footer[data-etcan-footer]");
  if (!footer && document.body) {
    footer = document.createElement("footer");
    footer.setAttribute("data-etcan-footer", "true");
    footer.className = "etcan-footer";
    document.body.appendChild(footer);
  }

  if (footer) {
    footer.innerHTML = `
      <div class="etcan-container">
        <div>ETCAN Académie — Coran • Langue arabe • Tarbiya</div>
        <div class="etcan-social" aria-label="Réseaux sociaux">
          <a href="https://www.facebook.com/etcanacademie" target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          <a href="https://wa.me/message/LDR3S4BGWII7N1" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href="https://www.instagram.com/etcanacademie" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </div>
    `;
  }

  /* 5. Affichage dynamique des pages récentes hors index.html */
  const isHomePage =
    window.location.pathname === "/" ||
    window.location.pathname.endsWith("/index.html");

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  if (!isHomePage && footer && footer.parentNode) {
    fetch("/pages.json", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : []))
      .then((pages) => {
        if (!Array.isArray(pages) || pages.length === 0) return;

        const linksHtml = pages
          .map((p) => {
            const title =
              typeof p === "string"
                ? p
                : p.title || p.titre || p.name || p.nom || p.label || "";
            const url =
              typeof p === "string"
                ? p
                : p.url || p.href || p.link || p.lien || p.path || "#";

            if (!title && !url) return "";

            return `<li style="margin:6px 0;"><a href="${escapeHtml(url)}" style="color:#0b3b28;text-decoration:none;font-weight:500;">${escapeHtml(title || url)}</a></li>`;
          })
          .filter(Boolean)
          .join("");

        if (!linksHtml) return;

        const panel = document.createElement("section");
        panel.setAttribute("aria-label", "Pages récentes");
        panel.style.cssText =
          "max-width:1140px;margin:28px auto 0;padding:16px 20px;background:#ffffff;border:1px solid #e6dfd1;border-radius:14px;font-family:'Plus Jakarta Sans','Noto Naskh Arabic',system-ui,sans-serif;";

        panel.innerHTML = `
          <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#4e5b53;margin-bottom:8px;">
            Autres pages &amp; leçons
          </div>
          <ul style="list-style:none;padding:0;margin:0;">${linksHtml}</ul>
        `;

        footer.parentNode.insertBefore(panel, footer);
      })
      .catch(() => {});
  }
})();