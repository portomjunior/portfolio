// SEO + analytics, run at the end of build.mjs.
// - Pre-renders the English text into the page so crawlers see it without JavaScript.
// - Writes one static, indexable page per public case at /work/<slug>/.
// - Writes robots.txt, sitemap.xml and the share image.
// - Adds Vercel Web Analytics + Speed Insights (cookieless), and Microsoft Clarity
//   only when CLARITY_ID is set, loaded after the visitor accepts the consent banner.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";

export function seo({ html, cases, en, root }) {
  const SITE = (process.env.SITE_URL || "https://marcelo-porto.vercel.app").replace(/\/$/, "");
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const plain = (s) => String(s ?? "").replace(/<[^>]+>/g, "");
  const get = (k) => k.split(".").reduce((o, p) => o?.[p], en);
  const pub = cases.filter((c) => !c.locked);
  const today = new Date().toISOString().slice(0, 10);
  const out = (f) => new URL(`./dist/${f}`, root);

  // 1. Pre-render English text into empty data-t elements and the hero title.
  html = html.replace(/(data-t="([^"]+)"[^>]*>)(<\/)/g, (m, open, key, close) => { const v = get(key); return typeof v === "string" ? open + v + close : m; });
  html = html.replace('<h1 id="title"></h1>', `<h1 id="title">${en.h1}</h1>`);

  // 2. Structured data for the person and the site.
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": `${SITE}/#person`, name: "Marcelo Porto Jr", alternateName: ["Marcelo Porto", "Marcelo Porto Junior"], jobTitle: "Senior Product Designer", description: "Senior Product Designer, 8+ years in fintech, crypto and banking: design systems, complex flows and AI-assisted design. Spain-based, remote across Europe and LATAM.", homeLocation: { "@type": "Country", name: "Spain" }, address: { "@type": "PostalAddress", addressCountry: "ES" }, url: `${SITE}/`, image: { "@type": "ImageObject", url: `${SITE}/me.jpg`, creditText: "Nicolaevsky", creator: { "@type": "Person", name: "Nicolaevsky", url: "https://nicolaevsky.com/pt/inicio" } },
        sameAs: ["https://www.linkedin.com/in/porto-mjr/", "https://calendly.com/portomjunior/talk-to-porto"], email: "mailto:portomjunior@gmail.com",
        knowsAbout: ["Product design", "UX design", "Design systems", "Design operations", "Fintech", "Crypto", "Banking", "Regulated products", "Front-end development", "AI automation"],
        areaServed: ["Europe", "Latin America"] },
      { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "Marcelo Porto Jr, Senior Product Designer", inLanguage: ["en", "pt-BR", "es", "fr"], publisher: { "@id": `${SITE}/#person` } },
      { "@type": "ItemList", name: "Case studies", itemListElement: pub.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/work/${c.slug}/`, name: c.title })) },
    ],
  };
  html = html.replace("<!--LDJSON-->", `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`);

  // 3. Plain links to every public case page, so crawlers can follow them.
  html = html.replace("<!--CASELINKS-->", `<div class="clinks" role="navigation" aria-label="Case studies"><span>Case studies</span>${pub.map((c) => `<a href="/work/${c.slug}/">${esc(en.short?.[c.slug] || c.client)}</a>`).join("")}</div>`);

  // 4. Analytics.
  const clarity = (process.env.CLARITY_ID || "").replace(/[^a-z0-9]/gi, "");
  const analytics = `<script>
window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
window.va("beforeSend",function(e){var h=location.hash;if(h.indexOf("#case-")===0){return Object.assign({},e,{url:location.origin+"/work/"+h.slice(6)+"/"})}return e});
window.si=window.si||function(){(window.siq=window.siq||[]).push(arguments)};
</script>
<script defer src="/_vercel/insights/script.js"></script>
<script defer src="/_vercel/speed-insights/script.js"></script>${clarity ? `
<div id="consent" hidden role="dialog" aria-live="polite"><p id="consentT"></p><div><button type="button" id="consentN"></button><button type="button" class="y" id="consentY"></button></div></div>
<script>
(function(){var ID="${clarity}",K="consent-v1",T={en:["This site uses Microsoft Clarity to see how pages are used, with cookies. Is that OK?","No thanks","Allow"],pt:["Este site usa o Microsoft Clarity, com cookies, para entender como as páginas são usadas. Tudo bem?","Não, obrigado","Permitir"],fr:["Ce site utilise Microsoft Clarity, avec des cookies, pour comprendre l’usage des pages. D’accord ?","Non merci","Accepter"],es:["Este sitio usa Microsoft Clarity, con cookies, para entender cómo se usan las páginas. ¿De acuerdo?","No, gracias","Permitir"]};
function load(){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script",ID);window.clarity("consent")}
var v=localStorage.getItem(K);if(v==="y"){load();return}if(v==="n")return;
var b=document.getElementById("consent"),l=(document.documentElement.lang||"en").slice(0,2),t=T[l]||T.en;
document.getElementById("consentT").textContent=t[0];document.getElementById("consentN").textContent=t[1];document.getElementById("consentY").textContent=t[2];b.hidden=false;
document.getElementById("consentY").onclick=function(){localStorage.setItem(K,"y");b.hidden=true;load()};
document.getElementById("consentN").onclick=function(){localStorage.setItem(K,"n");b.hidden=true};})();
</script>` : ""}`;
  html = html.replace("<!--ANALYTICS-->", analytics);
  writeFileSync(out("index.html"), html);

  // 5. Static case pages.
  const font = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">`;
  const css = `*{box-sizing:border-box}body{margin:0;font:17px/1.6 Geist,system-ui,sans-serif;color:#0d0f17;background:#fff}a{color:inherit}
.w{max-width:880px;margin:0 auto;padding:28px 22px 80px}.top{display:flex;justify-content:space-between;gap:12px;font-size:14px;margin-bottom:48px}.top a{text-decoration:none;opacity:.7}.top a:hover{opacity:1}
.k{font:500 12px/1.4 "Geist Mono",monospace;letter-spacing:.08em;text-transform:uppercase;color:#62656f}h1{font-size:clamp(32px,5vw,48px);line-height:1.08;letter-spacing:-.025em;font-weight:500;margin:14px 0 18px}
.lede{font-size:19px;color:#3a3d47}.meta{display:flex;flex-wrap:wrap;gap:6px 22px;font-size:14px;color:#62656f;margin:20px 0 34px}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:18px;border-top:1px solid #e6e6ea;border-bottom:1px solid #e6e6ea;padding:24px 0;margin:0 0 40px}.stats b{display:block;font-size:30px;font-weight:500;letter-spacing:-.02em}.stats span{font-size:14px;color:#62656f}
h2{font-size:24px;font-weight:500;letter-spacing:-.015em;margin:48px 0 14px}figure{margin:0 0 22px}figure img{width:100%;height:auto;border-radius:14px;border:1px solid #eee;background:#f6f6f8}figcaption{font-size:14px;color:#62656f;margin-top:8px}
.ph{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:18px}table{width:100%;border-collapse:collapse;font-size:15px}td,th{text-align:left;vertical-align:top;padding:12px 10px 12px 0;border-top:1px solid #e6e6ea}th{font:500 12px "Geist Mono",monospace;text-transform:uppercase;letter-spacing:.06em;color:#62656f}
li{margin:0 0 10px}.cta{display:flex;flex-wrap:wrap;gap:10px;margin:44px 0 0}.btn{display:inline-block;padding:12px 20px;border-radius:999px;background:#0d0f17;color:#fff;text-decoration:none;font-size:15px}.btn.g{background:#fff;color:#0d0f17;border:1px solid #0d0f17}
.more{margin-top:64px;border-top:1px solid #e6e6ea;padding-top:24px;font-size:14px;display:flex;flex-wrap:wrap;gap:8px 18px}.more a{opacity:.7;text-decoration:none}.more a:hover{opacity:1;text-decoration:underline}`;
  const abs = (src) => `${SITE}/${src}`;
  mkdirSync(out("work"), { recursive: true });
  for (const c of pub) {
    const url = `${SITE}/work/${c.slug}/`;
    const desc = plain(c.summary).slice(0, 300);
    const img = c.cover?.[0]?.src || c.screens?.[0]?.src || c.figures?.[0]?.src;
    const pic = (p, alt) => `<figure><img src="/${p.src}" alt="${esc(alt || p.cap || c.title)}" loading="lazy" decoding="async">${p.cap ? `<figcaption>${esc(p.cap)}</figcaption>` : ""}</figure>`;
    const article = { "@context": "https://schema.org", "@type": "CreativeWork", headline: c.title, description: desc, url, image: img ? abs(img) : `${SITE}/og.jpg`,
      author: { "@type": "Person", name: "Marcelo Porto Jr", url: `${SITE}/` }, inLanguage: "en", about: c.tag, dateModified: today };
    const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Marcelo Porto Jr", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: en.short?.[c.slug] || c.client, item: url }] };
    const page = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)} · Marcelo Porto Jr</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="article"><meta property="og:site_name" content="Marcelo Porto Jr"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(c.title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${img ? abs(img) : `${SITE}/og.jpg`}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(c.title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${img ? abs(img) : `${SITE}/og.jpg`}">
${font}<style>${css}</style>
<script type="application/ld+json">${JSON.stringify([article, crumbs]).replace(/</g, "\\u003c")}</script></head><body><main class="w">
<div class="top"><a href="/">← Marcelo Porto Jr · Senior Product Designer</a><a href="/#case-${c.slug}">Interactive version →</a></div>
<div class="k">${esc(c.client)} · ${esc(c.tag)} · ${esc(c.year)}</div>
<h1>${esc(c.title)}</h1><p class="lede">${esc(c.summary)}</p>
<div class="meta"><span><b>Role</b> ${esc(c.role)}</span>${c.status ? `<span><b>Status</b> ${esc(c.status)}</span>` : ""}</div>
${c.stats?.length ? `<div class="stats">${c.stats.map((s) => `<div><b>${esc(s.v)}</b><span>${esc(s.l)}</span></div>`).join("")}</div>` : ""}
${c.figures?.[0] ? pic(c.figures[0]) : ""}
<h2>Context</h2><p>${esc(c.context)}</p>${c.ambiguity ? `<h2>What was unclear</h2><p>${esc(c.ambiguity)}</p>` : ""}
${c.d?.length ? `<h2>Decision log</h2><table><thead><tr><th>Decision</th><th>Why</th><th>Instead of</th></tr></thead><tbody>${c.d.map(([a, b, x]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td><td>${esc(x)}</td></tr>`).join("")}</tbody></table>` : ""}
${c.screens?.length ? `<h2>Screens</h2><div class="${c.wide ? "" : "ph"}">${c.screens.map((p) => pic(p)).join("")}</div>` : ""}
${(c.figures || []).slice(1).map((p) => pic(p)).join("")}
${c.ripple?.length ? `<h2>What it touched</h2><ul>${c.ripple.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>${c.eng ? `<p><b>With engineering.</b> ${esc(c.eng)}</p>` : ""}` : ""}
<h2>Process</h2><ol>${c.process.map(([h, d]) => `<li><b>${esc(h)}.</b> ${esc(d)}</li>`).join("")}</ol>
<h2>What changed</h2><ul>${c.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
${c.tools?.length ? `<p class="meta">${c.tools.map(esc).join(" · ")}</p>` : ""}
<div class="cta"><a class="btn" href="/#case-${c.slug}">Open the interactive case</a>${c.live ? `<a class="btn g" href="${esc(c.live)}" target="_blank" rel="noopener">Live case site ↗</a>` : ""}<a class="btn g" href="https://www.linkedin.com/in/porto-mjr/" target="_blank" rel="noopener">LinkedIn</a></div>
<nav class="more" aria-label="More case studies">${pub.filter((x) => x.slug !== c.slug).map((x) => `<a href="/work/${x.slug}/">${esc(en.short?.[x.slug] || x.client)}</a>`).join("")}</nav>
</main>${analytics.replace(/<div id="consent"[\s\S]*$/, "")}</body></html>`;
    mkdirSync(out(`work/${c.slug}`), { recursive: true });
    writeFileSync(out(`work/${c.slug}/index.html`), page);
  }

  // 6. robots.txt, sitemap.xml, share image.
  writeFileSync(out("robots.txt"), `User-agent: *\nAllow: /\nDisallow: /enc/\nDisallow: /proto/\n\nSitemap: ${SITE}/sitemap.xml\n# Plain-text summary for AI agents: ${SITE}/llms.txt\n`);
  const urls = [`${SITE}/`, ...pub.map((c) => `${SITE}/work/${c.slug}/`)];
  writeFileSync(out("sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
  if (existsSync(new URL("./src/og.jpg", root))) copyFileSync(new URL("./src/og.jpg", root), out("og.jpg"));

  // 7. llms.txt: a plain map of the site for AI agents and recruiting tools.
  const locked = cases.filter((c) => c.locked);
  writeFileSync(out("llms.txt"), `# Marcelo Porto Jr, Senior Product Designer

> Senior Product Designer with 8+ years in fintech, crypto and banking. Owns complex product areas from problem framing to shipped code, builds design systems, and uses AI in design operations. Independent contractor based in Spain, working remotely with clients across Europe and LATAM. Languages: Portuguese (native), English, French.

## CV
- [CV in Markdown](${SITE}/cv.md): full work history, skills and education as plain text.
- [CV as PDF](${SITE}/Marcelo_Porto_CV.pdf)
- [CV as Word file](${SITE}/Marcelo_Porto_CV.docx)
- [Book a 30-min call](https://calendly.com/portomjunior/talk-to-porto)
- [LinkedIn](https://www.linkedin.com/in/porto-mjr/)

## Public case studies
${pub.map((c) => `- [${c.title}](${SITE}/work/${c.slug}/): ${c.client}, ${c.year}. ${c.summary}`).join("\n")}

## Password-protected case studies
${locked.map((c) => `- ${en.short?.[c.slug] || c.client}: password on request via WhatsApp (https://wa.me/33779782261).`).join("\n")}
`);
  return pub.length;
}
