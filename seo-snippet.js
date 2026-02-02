// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.wiemshonorguard.org",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.wiemshonorguard.org/","title_tag":"Wisconsin EMS Honor Guard Services | WI EMS Honor Guard","meta_description":"Wisconsin EMS Honor Guard providing Honor Guard Services, Funeral Planning Assistance and Wisconsin Memorial Services for Fallen EMS Providers and Line of Duty Deaths."},{"page_url":"https://www.wiemshonorguard.org/contact-us-1","title_tag":"Honor Guard Services Contact | WI EMS Honor Guard","meta_description":"Contact Wisconsin EMS Honor Guard for Honor Guard Services, Funeral Planning Assistance and Wisconsin Memorial Services supporting Fallen EMS Providers and ambulance services."},{"page_url":"https://www.wiemshonorguard.org/about-3","title_tag":"Privacy Policy Wisconsin EMS | WI EMS Honor Guard","meta_description":"Read how Wisconsin EMS Honor Guard protects your data while supporting Honor Guard Services, Funeral Planning Assistance and Wisconsin Memorial Services across the state."},{"page_url":"https://www.wiemshonorguard.org/report-a-fatality","title_tag":"Report Line of Duty Death | WI EMS Honor Guard","meta_description":"Report a Line of Duty Death or Active Duty Death to Wisconsin EMS Honor Guard for rapid Honor Guard Services, Funeral Planning Assistance and support for Fallen EMS Providers."},{"page_url":"https://www.wiemshonorguard.org/hg-services","title_tag":"Honor Guard Services Wisconsin | WI EMS Honor Guard","meta_description":"Honor Guard Services for Line of Duty Death, Active Duty and retired Fallen EMS Providers in Wisconsin, including Funeral Planning Assistance and Wisconsin Memorial Services."},{"page_url":"https://www.wiemshonorguard.org/frequently-asked-questions","title_tag":"Line of Duty Death FAQ | WI EMS Honor Guard","meta_description":"Answers about Line of Duty Death honors, Honor Guard Services, Funeral Planning Assistance, benefits and Wisconsin Memorial Services for Fallen EMS Providers and families."},{"page_url":"https://www.wiemshonorguard.org/join-us","title_tag":"About Wisconsin EMS Honor Guard | WI EMS Honor Guard","meta_description":"Learn about Wisconsin EMS Honor Guard, our Honor Guard Services for Line of Duty Death and Fallen EMS Providers, and how we support ambulance services across Wisconsin."},{"page_url":"https://www.wiemshonorguard.org/what-is-hg","title_tag":"What Is an EMS Honor Guard | WI EMS Honor Guard","meta_description":"Discover what an EMS Honor Guard is, how we honor Fallen EMS Providers, support Line of Duty Death services and provide ceremonial Honor Guard Services across Wisconsin."},{"page_url":"https://www.wiemshonorguard.org/my-commitment","title_tag":"Join Wisconsin EMS Honor Guard | WI EMS Honor Guard","meta_description":"Join Wisconsin EMS Honor Guard to provide Honor Guard Services, Wisconsin Memorial Services and support for Fallen EMS Providers, Line of Duty Deaths and ambulance services."}],"keywords":["Wisconsin EMS Honor Guard","Line of Duty Death","Fallen EMS Providers","Honor Guard Services","Funeral Planning Assistance","EMS Uniform Classifications","Crisis Help for Responders","Grieving Support Resources","Ambulance Service Support","Wisconsin Memorial Services"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": "https://www.wiemshonorguard.org/#organization",
  "url": "https://www.wiemshonorguard.org/",
  "name": "Wisconsin EMS Honor Guard Association, Inc",
  "alternateName": "WI EMS HONOR GUARD Association, Inc.",
  "description": "The Wisconsin EMS Honor Guard Association, Inc. is a 501(c)(3) volunteer organization that provides dignified funeral and memorial services for Wisconsin EMS providers, including Line of Duty Death, Active Duty Death, and Retired EMS personnel, as well as presentation of colors and ceremonial representation at events.",
  "logo": "https://static.wixstatic.com/media/8a6a6f_fc80a261530c4f2a8e3ae6ed6a630e2a%7Emv2.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/8a6a6f_fc80a261530c4f2a8e3ae6ed6a630e2a%7Emv2.jpg",
  "image": [
    "https://static.wixstatic.com/media/8a6a6f_fc80a261530c4f2a8e3ae6ed6a630e2a%7Emv2.jpg/v1/fit/w_2500,h_1330,al_c/8a6a6f_fc80a261530c4f2a8e3ae6ed6a630e2a%7Emv2.jpg",
    "https://static.wixstatic.com/media/8a6a6f_6c2ae9ba52f34977b4474f9d8c982840~mv2.png/v1/crop/x_3,y_0,w_244,h_300/fill/w_73,h_96,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/WI%20EMSHG%20Logo%20HQ%20website%20back.png"
  ],
  "email": "admin@wiemshonorguard.org",
  "telephone": "+1-715-684-9069",
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Wisconsin"
  },
  "sameAs": [],
  "nonprofitStatus": "https://schema.org/Nonprofit501c3",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "general",
      "telephone": "+1-715-684-9069",
      "email": "admin@wiemshonorguard.org",
      "url": "https://www.wiemshonorguard.org/contact-us-1"
    },
    {
      "@type": "ContactPoint",
      "contactType": "emergency fatality reporting",
      "telephone": "+1-715-684-9069",
      "url": "https://www.wiemshonorguard.org/report-a-fatality"
    }
  ],
  "foundingDate": "2003",
  "isAccessibleForFree": true,
  "urlTemplate": "https://www.wiemshonorguard.org/{+path}",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Honor Guard Service Levels",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Line of Duty Death Funeral Services",
        "description": "Dignified funeral and memorial services for EMS providers who have suffered a Line of Duty Death in Wisconsin, following National EMS Memorial Standards. Includes assistance in funeral planning, benefits information, United States casket flag, badge shroud, bell service or last page, bagpiper and/or Taps bugle, casket guard, uniformed members section, color guard, procession of emergency vehicles, and forwarding of personnel information to the National EMS Memorial."
      },
      {
        "@type": "Offer",
        "name": "Active Duty Death Funeral Services",
        "description": "Honor guard services for full-time or volunteer EMS members serving in an active capacity whose death is not directly related to an EMS call. May include EMS flag, badge shroud, bell service or last page, casket guard, uniformed members section, and honor and color guard corridor of honor."
      },
      {
        "@type": "Offer",
        "name": "Retired EMS Personnel Funeral Services",
        "description": "Honor guard presence for retired members of emergency medical service agencies, including badge shroud, uniformed members section, and honor and color guard corridor of honor of all uniformed personnel."
      },
      {
        "@type": "Offer",
        "name": "Presentation of Colors and Ceremonial Representation",
        "description": "Presentation of Colors (flags) and honor guard representation at conferences, graduations, parades, award ceremonies, memorial services, government events, and other special events across Wisconsin."
      }
    ]
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
