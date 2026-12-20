(function () {
  const ROOT = ""; // Laisser vide pour pointer depuis la racine du site (/images/..., /#...)
  const WHATSAPP_BUSINESS_URL = "https://wa.me/message/LDR3S4BGWII7N1";

  /* 1. Ajout automatique du favicon si absent */
  if (!document.querySelector('link[rel="icon"]')) {
    const iconLink = document.createElement("link");
    iconLink.rel = "icon";
    iconLink.type = "image/svg+xml";
    iconLink.href = `${ROOT}/images/logo-etcan.svg`;
    document.head.appendChild(iconLink);
  }

  /* 2. Styles autonomes du header, du footer, du menu mobile et du CTA interne */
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

      .etcan-cta-box {
        margin: 2rem 0;
        padding: 1.25rem;
        border: 1px solid #e6dfd1;
        border-radius: 12px;
        background: #fbf8f1;
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
        align-items: center;
        font-family: "Plus Jakarta Sans", "Noto Naskh Arabic", system-ui, -apple-system, sans-serif;
      }

      .etcan-cta-box p {
        margin: 0;
        flex: 1 1 100%;
        color: #1d2621;
        font-weight: 600;
      }

      .etcan-cta-box a,
      .etcan-cta-box button {
        text-decoration: none;
        padding: 0.6rem 1rem;
        border-radius: 8px;
        font-weight: 600;
        font-size: 0.92rem;
        border: 1px solid #0b3b28;
        background: #ffffff;
        color: #0b3b28;
        cursor: pointer;
        font-family: inherit;
      }

      .etcan-cta-box a.etcan-cta-primary {
        background: #0b3b28;
        color: #fbf8f1;
      }

      .etcan-cta-share-label {
        width: 100%;
        font-size: 0.85rem;
        color: #4e5b53;
        margin-top: 0.25rem;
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
          <a href="${WHATSAPP_BUSINESS_URL}" target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href="https://www.instagram.com/etcanacademie" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </div>
    `;
  }

  /* 5. Affichage dynamique des pages récentes + collecte des dossiers du blog */
  const currentPathname = window.location.pathname;
  const normalizedCurrentPath = currentPathname.toLowerCase();
  const isHomePage =
    currentPathname === "/" || currentPathname.endsWith("/index.html");

  const blogFolders = new Set(["/ar/", "/blog"]);
  const excludedPages = new Set([
    "/",
    "/index.html",
    "/blog.html",
    "/contact.html",
    "/disponibilites.html",
    "/inscriptionform.html",
    "/temoignages.html",
  ]);

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildCtaBox(isTestimonials) {
    if (!document.body || document.querySelector(".etcan-cta-box")) return;

    const target =
      document.querySelector("article") ||
      document.querySelector("main") ||
      document.body;
    if (!target) return;

    const pageUrl = encodeURIComponent(window.location.href);
    const pageTitle = encodeURIComponent(document.title || "ETCAN Académie");
    const waShare = `https://wa.me/?text=${pageTitle}%20${pageUrl}`;
    const fbShare = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;

    const messageText = isTestimonials
      ? "هل ترغب في تجربة مماثلة لأبنائك أو لك؟ اختر موعداً أو ابدأ التسجيل."
      : "أعجبك الدرس؟ اختر وقتاً مناسباً أو احجز حصة تجريبية مع معلمك.";

    const box = document.createElement("section");
    box.className = "etcan-cta-box";
    box.setAttribute("aria-label", "التسجيل والمشاركة");
    box.setAttribute("dir", "rtl");
    box.innerHTML = `
      <p>${escapeHtml(messageText)}</p>
      <a href="${ROOT}/disponibilites.html">اطّلع على المواعيد المتاحة</a>
      <a href="${ROOT}/InscriptionForm.html" class="etcan-cta-primary">سجّل الآن في أكاديمية إتقان</a>
      <a href="${WHATSAPP_BUSINESS_URL}" target="_blank" rel="noopener noreferrer">واتساب الأكاديمية</a>
      <div class="etcan-cta-share-label">مشاركة الدرس عبر الشبكات:</div>
      <a href="${waShare}" target="_blank" rel="noopener noreferrer">مشاركة واتساب</a>
      <a href="${fbShare}" target="_blank" rel="noopener noreferrer">مشاركة فيسبوك</a>
      <button type="button" data-etcan-copy-link>نسخ الرابط</button>
    `;

    const copyBtn = box.querySelector("[data-etcan-copy-link]");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        const originalText = copyBtn.textContent;
        const done = () => {
          copyBtn.textContent = "تم نسخ الرابط";
          setTimeout(() => {
            copyBtn.textContent = originalText;
          }, 1800);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(window.location.href).then(done).catch(() => {});
        }
      });
    }

    target.appendChild(box);
  }

  function matchesLessonPath(pathnameLower) {
    if (document.body && document.body.dataset.pageType === "article") return true;
    if (pathnameLower.includes("temoignages")) return true;
    if (excludedPages.has(pathnameLower)) return false;

    for (const folder of blogFolders) {
      if (pathnameLower.includes(folder)) return true;
    }
    return false;
  }

  function injectLessonCtaIfNeeded() {
    const isTestimonials = normalizedCurrentPath.includes("temoignages");
    if (matchesLessonPath(normalizedCurrentPath)) {
      buildCtaBox(isTestimonials);
    }
  }

  injectLessonCtaIfNeeded();

  if (!isHomePage && footer && footer.parentNode) {
    fetch(`${ROOT}/pages.json`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : []))
      .then((pages) => {
        if (!Array.isArray(pages) || pages.length === 0) return;

        const grouped = new Map();

        pages.forEach((p) => {
          const rawUrl = typeof p === "string" ? p : p.url || p.href || "#";
          if (!rawUrl || rawUrl === currentPathname) return;

          const cleanUrl = rawUrl.startsWith("/") ? rawUrl : `/${rawUrl}`;
          const lowerUrl = cleanUrl.toLowerCase();

          // التقاط مجلدات الدروس التي تظهر في البلوج تلقائياً
          if (!excludedPages.has(lowerUrl) && lowerUrl.endsWith(".html")) {
            const lastSlash = lowerUrl.lastIndexOf("/");
            if (lastSlash > 0) {
              blogFolders.add(lowerUrl.slice(0, lastSlash + 1));
            }
          }

          const title = typeof p === "string" ? p : p.title || p.titre || p.name || cleanUrl;
          const cat = typeof p === "object" && p.category ? p.category : "Autres pages";

          if (!grouped.has(cat)) grouped.set(cat, []);
          grouped.get(cat).push({ title, url: cleanUrl });
        });

        // إعادة تقييم الحقن بعد معرفة مجلدات الدروس من pages.json
        injectLessonCtaIfNeeded();

        if (grouped.size === 0) return;

        let groupsHtml = "";
        grouped.forEach((items, cat) => {
          const linksHtml = items
            .map(
              (item) =>
                `<li style="margin:5px 0;"><a href="${escapeHtml(item.url)}" style="color:#0b3b28;text-decoration:none;font-weight:500;">${escapeHtml(item.title)}</a></li>`
            )
            .join("");

          groupsHtml += `
            <div style="min-width:190px;flex:1;">
              <div style="font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#0b3b28;margin-bottom:6px;">
                ${escapeHtml(cat)}
              </div>
              <ul style="list-style:none;padding:0;margin:0;">${linksHtml}</ul>
            </div>
          `;
        });

        const panel = document.createElement("section");
        panel.setAttribute("aria-label", "Pages récentes par thématique");
        panel.style.cssText =
          "max-width:1140px;margin:28px auto 0;padding:18px 20px;background:#ffffff;border:1px solid #e6dfd1;border-radius:14px;font-family:'Plus Jakarta Sans','Noto Naskh Arabic',system-ui,sans-serif;";

        panel.innerHTML = `
          <div style="font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#4e5b53;margin-bottom:14px;">
            Autres pages &amp; leçons
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:20px;">${groupsHtml}</div>
        `;

        footer.parentNode.insertBefore(panel, footer);
      })
      .catch(() => {});
  }
})();