// 다운로드 사이트의 HTML을 만듭니다. 사용법: 저장소 폴더에서 `node tools/build.mjs`
// 내용은 tools/content.mjs에 있고, 이 파일은 페이지 구조만 담당합니다. 설치할 패키지는 없습니다.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { APPS, PRIVACY, SITE } from "./content.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const hash = f => createHash("sha256").update(readFileSync(join(ROOT, f))).digest("hex").slice(0, 8);
const CSS = "style.css?v=" + hash("style.css");
const JS = "app.js?v=" + hash("app.js");
const RELEASES = `https://github.com/${SITE.repo}/releases`;

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const mb = bytes => bytes >= 1048576 ? Math.round(bytes / 1048576) + " MB" : Math.round(bytes / 1024) + " KB";
const fileUrl = (w, v) => `${RELEASES}/download/${w.tag}-v${v}/${w.file}`;

// 언어 하나에 필요한 도구. path는 언어 폴더 기준 페이지 경로("" = 홈, "altospdf/" 등)입니다.
function context(lang, path) {
  const i = lang === "ko" ? 0 : 1;
  const depth = (path ? 1 : 0) + i;
  return {
    lang, path,
    t: pair => esc(pair[i]),
    T: (ko, en) => i ? en : ko,
    root: "../".repeat(depth) || "./",                    // 저장소 맨 위
    home: "../".repeat(path ? 1 : 0) || "./",             // 같은 언어의 홈
  };
}

// 방문자의 브라우저가 최신 버전을 읽는 곳. 이 정보가 필요한 페이지에만 접속을 허용합니다.
const GITHUB_API = "https://api.github.com", STORE_API = "https://displaycatalog.mp.microsoft.com";
// Microsoft Store 앱의 버전 표시에 붙이는 제품 ID와 HTML에 적힌 버전(app.js가 읽음)
const storeAttr = p => p.kind === "store" ? ` data-store="${p.url.split("/").pop()}" data-v="${p.version}"` : "";

function page(c, { title, description, connect, body }) {
  const { T, root, home, path } = c;
  const other = c.lang === "ko" ? root + "en/" + path : root + path;
  const nav = [["", T("앱 목록", "Apps")], ["about/", T("배포 원칙", "About")], ["support/", T("문의", "Contact")]];
  const current = path === "about/" || path === "support/" ? path : "";
  return `<!doctype html>
<!-- tools/build.mjs가 만든 파일입니다. 직접 고치지 말고 tools/content.mjs나 tools/build.mjs를 고친 뒤 다시 만드세요. -->
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- 보안: 이 사이트의 스크립트·글꼴만 쓰고, 통신은 이 페이지에 필요한 곳으로만 한정 -->
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src ${connect || "'none'"}; form-action 'self'; base-uri 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="icon" type="image/png" sizes="64x64" href="${root}icons/alto-tab.png">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE.url}${c.lang === "en" ? "en/" : ""}${path}">
<link rel="alternate" hreflang="ko" href="${SITE.url}${path}">
<link rel="alternate" hreflang="en" href="${SITE.url}en/${path}">
<link rel="preload" href="${root}fonts/Paperlogy-8ExtraBold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${root}fonts/NotoSansKR.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}${CSS}">
<script src="${root}${JS}" defer></script>
</head>
<body>
<header class="top">
  <a class="brand" href="${home}" aria-label="${T("alto 앱 목록", "alto apps")}">alto<span>.</span></a>
  <nav aria-label="${T("주 메뉴", "Main")}">
${nav.map(([p, name]) => `    <a href="${home}${p}"${p === current ? (path === p ? ' aria-current="page"' : ' aria-current="true"') : ""}>${name}</a>`).join("\n")}
  </nav>
  <a class="lang" href="${other}" hreflang="${T("en", "ko")}" lang="${T("en", "ko")}">${T("English", "한국어")}</a>
</header>
<main>
${body.trim()}
</main>
<footer>
  <p>${T("개인 개발자 alto가 운영하는 비상업 배포 페이지입니다.", "A non-commercial download site run by alto, an independent developer.")}</p>
  <p><a href="mailto:${SITE.email}">${SITE.email}</a><a href="${RELEASES}">${T("GitHub 배포 목록", "GitHub releases")}</a></p>
</footer>
</body>
</html>
`;
}

/* ── 홈 ── */
function homePage(lang) {
  const c = context(lang, "");
  const { t, T, root } = c;
  const facts = [
    [T("전면 무료", "Completely free"), T("광고, 결제, 유료 기능이 없습니다.", "No ads, no payments, no paid features.")],
    [T("개인정보 최소화", "Minimal data"), T("altosPDF, altosSNAP, altosTimer는 개인정보를 수집하지 않습니다. altosMEMO는 로그인과 동기화에 필요한 정보만 저장합니다.",
      "altosPDF, altosSNAP and altosTimer collect no personal information. altosMEMO stores only what sign-in and sync require.")],
    [T("공식 경로 배포", "Official sources"), T("Microsoft Store, Google Play, GitHub에서만 배포합니다.", "Released only through Microsoft Store, Google Play and GitHub.")],
    [T("파일 검증", "Verifiable files"), T("직접 내려받는 파일은 버전마다 SHA-256 값을 공개합니다.", "Every direct download is published with its SHA-256 value.")],
  ];
  const choice = (a, key, name) => {
    const p = a[key];
    if (!p) return "";
    const v = p.version || p.history[0].v;
    const live = p.tag ? ` data-live="${p.tag}"${p.file ? ` data-file="${p.file}"` : ""} data-v="${v}"` : storeAttr(p);
    return `
        <a class="pick" href="${a.id}/#${key}"><b>${name}</b> <span${live}>${v}</span> <em>${p.testing ? t(p.testing) : T("설치", "Install")}</em></a>`;
  };
  return page(c, {
    title: T("alto의 앱 다운로드", "alto's App Downloads"),
    description: T("개인 개발자 alto가 만들어 무료로 배포하는 Windows·Android 앱입니다. 필요한 앱만 버전별로 설치할 수 있습니다.",
                   "Free Windows and Android apps made by alto, an independent developer. Install only the apps and versions you need."),
    connect: [GITHUB_API, STORE_API].join(" "),
    body: `
<section class="hero">
  <h1>${T("alto의 앱 다운로드", "alto's App Downloads")}</h1>
  <p>${T("개발자 alto의 개인 배포 페이지입니다. 직접 사용하려고 만든 앱을 상업적 목적 없이 무료로 공개합니다. 필요한 앱만 선택하여 설치하시기 바랍니다.",
         "This is the personal download page of alto, an independent developer. I built these apps for my own use and share them free of charge, without commercial purpose. Install only the ones you need.")}</p>
</section>

<section class="facts" aria-label="${T("신뢰할 수 있는 근거", "Why you can trust these apps")}">
  <dl>
${facts.map(([k, v]) => `    <div><dt>${k}</dt><dd>${v}</dd></div>`).join("\n")}
  </dl>
  <a href="about/">${T("배포 원칙과 앱별 개인정보 처리 내용", "How I release apps and handle data")}</a>
</section>

<section id="apps">
  <h2>${T("앱 목록", "Apps")}</h2>
  <p class="sub">${T("운영 체제를 선택하면 해당 버전의 설치 안내로 이동합니다.", "Choose your system to go to that version's installation page.")}</p>
  <ul class="apps">
${APPS.map(a => `    <li>
      <img class="thumb" src="${root}shots/${lang}/thumb-${a.id}.webp" alt="" width="640" height="400">
      <div class="about">
        <h3><img class="icon-${a.id}" src="${root}${a.icon}" alt="" width="36" height="36"><a href="${a.id}/">${a.name}</a></h3>
        <p class="tagline">${t(a.tagline)}</p>
        <p>${t(a.summary)}</p>
      </div>
      <div class="picks">${choice(a, "windows", "Windows")}${choice(a, "android", "Android")}
      </div>
    </li>`).join("\n")}
  </ul>
</section>`,
  });
}

/* ── 앱별 페이지 ── */
function appPage(lang, a) {
  const c = context(lang, a.id + "/");
  const { t, T, root, home } = c;
  const row = (k, v, f) => `      <div><dt>${k}</dt><dd${f ? ` data-f="${f}"` : ""}>${v}</dd></div>`;
  const w = a.windows, d = a.android;
  let panels = "";

  if (w) {
    const latest = w.kind === "file" ? w.history[0] : null;
    const v = latest ? latest.v : w.version;
    panels += `
  <article class="panel" id="windows"${latest ? ` data-tag="${w.tag}" data-file="${w.file}" data-v="${v}"` : ""}>
    <h3>Windows <span data-f="version"${storeAttr(w)}>${v}</span></h3>
    <dl>
${[latest && row(T("배포일", "Released"), latest.date, "date"), latest && row(T("용량", "Size"), mb(latest.size), "size"),
   row(T("지원 환경", "Requires"), t(w.needs)), row(T("배포처", "Source"), latest ? "GitHub" : "Microsoft Store")].filter(Boolean).join("\n")}
    </dl>
    <a class="btn" ${latest ? `data-f="download" href="${fileUrl(w, v)}"` : `href="${w.url}" target="_blank" rel="noopener"`}>${latest ? T("다운로드", "Download") : T("Microsoft Store에서 설치", "Get it from Microsoft Store")}</a>
    <p class="note" data-f="started" role="status" hidden>${T("다운로드를 시작했습니다. 진행 상황은 브라우저의 다운로드 목록에서 확인하시기 바랍니다.", "Your download has started. Check your browser's download list for progress.")}</p>
    <p class="note">${t(w.note)}</p>${latest ? `
    <p class="note">${T(`게시자 서명이 없는 파일이므로 처음 실행할 때 Windows 경고가 표시될 수 있습니다. <a href="${home}about/#warning">경고 확인 및 파일 검증 방법</a>`,
                         `The file has no publisher signature, so Windows may show a warning the first time you run it. <a href="${home}about/#warning">About the warning and how to verify the file</a>`)}</p>
    <p class="note"><a href="#history">${T("이전 버전 다운로드", "Download an earlier version")}</a></p>` : ""}
  </article>`;
  }
  if (d) {
    panels += `
  <article class="panel" id="android"${d.tag ? ` data-tag="${d.tag}" data-v="${d.version}"` : ""}>
    <h3>Android <span data-f="version">${d.version}</span>${d.testing ? ` <small>${t(d.testing)}</small>` : ""}</h3>
    <dl>
${[row(T("용량", "Size"), T(`약 ${d.size} MB`, `About ${d.size} MB`), "size"), row(T("지원 환경", "Requires"), t(d.needs)), row(T("배포처", "Source"), "Google Play")].join("\n")}
    </dl>
    <a class="btn${d.testing ? " quiet" : ""}" href="${d.url}" target="_blank" rel="noopener">${d.testing ? T("Google Play 열기 (테스트 참여자 전용)", "Open Google Play (testers only)") : T("Google Play에서 설치", "Get it on Google Play")}</a>
    <p class="note">${t(d.note)}</p>${d.testing ? "" : `
    <figure class="qr"><img src="${root}${d.qr}" alt="${T(`${a.name} Google Play 주소 QR 코드`, `QR code for ${a.name} on Google Play`)}" width="96" height="96"><figcaption>${T("휴대폰 카메라로 스캔하면 Google Play가 열립니다.", "Scan with your phone's camera to open Google Play.")}</figcaption></figure>`}
  </article>`;
  }

  const names = { both: T("공통", "Both"), windows: "Windows", android: "Android" };
  const groups = Object.entries(a.features);
  const features = groups.map(([key, list]) => `
  <div class="features">${groups.length > 1 ? `
    <h3>${names[key]}</h3>` : ""}
    <dl>
${list.map(([k, v]) => `      <div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join("\n")}
    </dl>
  </div>`).join("");

  const shots = a.shots.map(s => {
    const base = `${root}shots/${lang}/${s.file}`;
    return `    <li><a class="shot${s.wide ? " wide" : ""}" href="${base}.${s.ext}"><img src="${base}-s.webp" alt="" loading="lazy"><span>${t(s.title)}</span></a></li>`;
  }).join("\n");

  let history = "";
  if (w && w.kind === "file") {
    const item = h => `      <li data-v="${h.v}">
        <div class="ver"><b>${h.v}</b><time datetime="${h.date}">${h.date}</time></div>
        <div class="changes">
          <ul>${h.notes[lang === "ko" ? 0 : 1].map(n => `<li>${esc(n)}</li>`).join("")}</ul>
          <details><summary>SHA-256</summary><code>${h.sha}</code></details>
        </div>
        <a class="btn quiet" href="${fileUrl(w, h.v)}" aria-label="${a.name} ${h.v} ${T("다운로드", "download")}">${T("다운로드", "Download")} <small>${mb(h.size)}</small></a>
      </li>`;
    const SHOWN = 3;
    history = `
<section id="history" data-tag="${w.tag}" data-file="${w.file}">
  <h2>${T("Windows 버전 기록", "Windows version history")}</h2>
  <p class="sub">${t(w.old)}</p>
  <ol class="history">
${w.history.slice(0, SHOWN).map(item).join("\n")}
  </ol>
  <details class="older"><summary>${T(`이전 버전 ${w.history.length - SHOWN}개 더 보기`, `Show ${w.history.length - SHOWN} earlier versions`)}</summary>
    <ol class="history">
${w.history.slice(SHOWN).map(item).join("\n")}
    </ol>
  </details>
</section>`;
  }

  const store = w && w.kind === "store" ? "Microsoft Store, Google Play" : "Google Play";
  return page(c, {
    title: `${a.name} | ${T("alto의 앱 다운로드", "alto's App Downloads")}`,
    description: `${a.name}: ${a.tagline[lang === "ko" ? 0 : 1]}. ${a.summary[lang === "ko" ? 0 : 1]}`,
    connect: [((w && w.tag) || (d && d.tag)) && GITHUB_API, w && w.kind === "store" && STORE_API].filter(Boolean).join(" "),
    body: `
<p class="crumb"><a href="${home}">${T("앱 목록", "Apps")}</a></p>
<section class="app-head">
  <img class="icon-${a.id}" src="${root}${a.icon}" alt="" width="72" height="72">
  <div>
    <h1>${a.name}</h1>
    <p class="tagline">${t(a.tagline)}</p>
  </div>
  <p>${t(a.summary)}</p>
</section>

<section class="install" aria-label="${T("버전별 설치", "Install by version")}">
  <h2>${T("설치", "Install")}</h2>
  <div class="panels">${panels}
  </div>${d ? `
  <p class="sub after">${T(`${store}는 최신 버전만 제공합니다. iPhone용 앱은 없습니다.`, `${store.replace(", ", " and ")} ${store.includes(",") ? "offer" : "offers"} only the latest version. There is no iPhone app.`)}</p>` : ""}
</section>

<section>
  <h2>${T("주요 기능", "Features")}</h2>${features}
</section>

<section>
  <h2>${T("화면", "Screenshots")}</h2>
  <ul class="shots" data-viewer="${T("이전 화면|다음 화면|닫기", "Previous|Next|Close")}">
${shots}
  </ul>
</section>
${history}
<section>
  <h2>${T("개인정보와 문의", "Privacy and contact")}</h2>
  <ul class="links">
${a.policies.map(p => `    <li><a href="${root}${p.href}">${t(p.title)}</a></li>`).join("\n") || `    <li>${T(`${a.name}은 개인정보를 수집하지 않으며, 새 버전을 확인할 때만 GitHub에 접속합니다.`, `${a.name} collects no personal information and connects to GitHub only to check for new versions.`)}</li>`}
    <li><a href="${home}support/?app=${a.name}">${T(`${a.name} 의견 보내기`, `Send feedback about ${a.name}`)}</a></li>
  </ul>
</section>`,
  });
}

/* ── 배포 원칙 ── */
function aboutPage(lang) {
  const c = context(lang, "about/");
  const { t, T, root, home } = c;
  const files = APPS.filter(a => a.windows && a.windows.kind === "file");
  const where = { store: "Microsoft Store", file: "GitHub" };
  const cell = (label, v) => `<td data-label="${label}">${v}</td>`;
  const L = { data: T("수집하는 정보", "Data collected"), net: T("인터넷 사용", "Internet use"), doc: T("처리방침", "Policy") };
  return page(c, {
    title: T("배포 원칙 | alto의 앱 다운로드", "About | alto's App Downloads"),
    description: T("alto 앱의 무료 운영 방침, 앱별 개인정보 처리 내용, 배포처, 파일 검증 방법을 안내합니다.", "How alto's apps are funded, what data each one stores, where they are released and how to verify the files."),
    body: `
<section class="hero small">
  <h1>${T("배포 원칙", "About these apps")}</h1>
  <p>${T("alto는 개인 개발자입니다. 기존 상용 앱에 만족하지 못하여 필요한 앱을 직접 개발했으며, 완성한 앱을 비상업적으로 공개합니다.",
         "alto is an independent developer. Existing commercial apps fell short, so I built the ones I needed and share them non-commercially.")}</p>
</section>

<section>
  <h2>${T("무료 운영", "Free of charge")}</h2>
  <p>${T("모든 앱은 무료이며 광고와 유료 기능이 없습니다. 앞으로도 무료로 운영할 예정입니다. 다만 클라우드를 사용하는 altosMEMO는 사용자가 크게 증가하면 운영 방식을 재검토할 수 있습니다.",
         "Every app is free, with no ads or paid features, and I plan to keep it that way. altosMEMO relies on a cloud service, so I may have to reconsider how it runs if the number of users grows a great deal.")}</p>
</section>

<section>
  <h2>${T("이용 조건", "Terms of use")}</h2>
  <p>${T("누구나 자유롭게 사용하고 배포할 수 있으나 상업적 이용은 금지합니다. 모든 앱의 아이콘 디자인, 콘셉트, 화면과 시스템 구성은 alto의 창작물입니다.",
         "You may use and share the apps freely, but commercial use is not allowed. The icons, concepts, screens and system design of every app are alto's original work.")}</p>
</section>

<section id="privacy">
  <h2>${T("앱별 개인정보 처리", "Data handling by app")}</h2>
  <table>
    <thead><tr><th scope="col">${T("앱", "App")}</th><th scope="col">${L.data}</th><th scope="col">${L.net}</th><th scope="col">${L.doc}</th></tr></thead>
    <tbody>
${PRIVACY.map(p => `      <tr><th scope="row">${p.app}</th>${cell(L.data, t(p.data))}${cell(L.net, t(p.net))}${cell(L.doc, p.href ? `<a href="${root}${p.href}" aria-label="${p.app} ${T("개인정보처리방침", "privacy policy")}">${T("전문 보기", "Read")}</a>` : T("해당 없음", "Not applicable"))}</tr>`).join("\n")}
    </tbody>
  </table>
</section>

<section id="sources">
  <h2>${T("배포처", "Where the apps are released")}</h2>
  <table>
    <thead><tr><th scope="col">${T("앱", "App")}</th><th scope="col">Windows</th><th scope="col">Android</th></tr></thead>
    <tbody>
${APPS.map(a => `      <tr><th scope="row"><a href="${home}${a.id}/">${a.name}</a></th>${cell("Windows", a.windows ? where[a.windows.kind] : T("없음", "None"))}${cell("Android", a.android ? "Google Play" + (a.android.testing ? ` (${t(a.android.testing)})` : "") : T("없음", "None"))}</tr>`).join("\n")}
    </tbody>
  </table>
</section>

<section id="warning">
  <h2>${T("Windows 경고와 파일 검증", "The Windows warning and verifying files")}</h2>
  <p>${T(`${files.map(a => a.name).join(", ")}의 Windows 파일에는 유료 인증서가 필요한 게시자 서명이 없습니다. 따라서 처음 실행할 때 「Windows의 PC 보호」 창이 표시될 수 있습니다. 아래 순서로 파일을 확인한 후 실행하시기 바랍니다.`,
         `The Windows files for ${files.map(a => a.name).join(" and ")} do not carry a publisher signature, which requires a paid certificate. Windows may therefore show a “Windows protected your PC” message the first time you run them. Check the file as follows before running it.`)}</p>
  <ol class="steps">
    <li>${T("이 사이트의 앱 페이지에서 내려받은 파일인지 확인합니다.", "Make sure you downloaded the file from an app page on this site.")}</li>
    <li>${T("파일이 있는 폴더에서 PowerShell을 열고 아래 명령을 실행합니다.", `Open PowerShell in the folder that contains the file and run ${files.length > 1 ? "one of these commands" : "this command"}.`)}
${files.map(a => `      <pre><code>Get-FileHash .\\${a.windows.file}</code></pre>`).join("\n")}
    </li>
    <li>${T(`표시된 값이 앱 페이지의 버전 기록에 있는 SHA-256 값과 일치하는지 대조합니다. (${files.map(a => `<a href="${home}${a.id}/#history">${a.name} 버전 기록</a>`).join(", ")}) 일치하지 않으면 실행하지 마십시오.`,
              `Compare the result with the SHA-256 value in the app's version history (${files.map(a => `<a href="${home}${a.id}/#history">${a.name}</a>`).join(", ")}). If they do not match, do not run the file.`)}</li>
    <li>${T("값이 일치하면 경고 창에서 「추가 정보」를 누른 후 「실행」을 선택합니다.", "If they match, select “More info” in the warning and then “Run anyway”.")}</li>
  </ol>
</section>`,
  });
}

/* ── 문의 ── */
function supportPage(lang) {
  const c = context(lang, "support/");
  const { T } = c;
  return page(c, {
    title: T("문의 | alto의 앱 다운로드", "Contact | alto's App Downloads"),
    description: T("alto 앱에 관한 문의와 의견을 이메일 또는 익명 양식으로 보낼 수 있습니다.", "Contact alto by email or send anonymous feedback about the apps."),
    connect: "https://docs.google.com",
    body: `
<section class="hero small">
  <h1>${T("문의", "Contact")}</h1>
  <p>${T("오류 신고와 기능 요청을 받습니다. 실시간 답변은 어렵지만 가능한 한 신속하게 업데이트에 반영하겠습니다.",
         "Send bug reports and feature requests here. I can't reply in real time, but I will work them into updates as quickly as I can.")}</p>
</section>

<section>
  <h2>${T("이메일", "Email")}</h2>
  <p><a class="mail" href="mailto:${SITE.email}">${SITE.email}</a></p>
</section>

<section>
  <h2>${T("익명 의견", "Anonymous feedback")}</h2>
  <p class="sub">${T("로그인 없이 보낼 수 있으며 내용은 공개되지 않습니다.", "No sign-in needed, and what you send is not made public.")}</p>
  <noscript><p>${T("이 양식은 JavaScript가 필요합니다. 위 이메일로 보내 주시기 바랍니다.", "This form needs JavaScript. Please use the email address above.")}</p></noscript>
  <form id="fb-form" hidden>
    <fieldset>
      <legend>${T("대상 앱 <small>(복수 선택 가능)</small>", "App <small>(choose one or more)</small>")}</legend>
${APPS.map(a => `      <label class="check"><input type="checkbox" name="fb-app" value="${a.name}"> ${a.name}</label>`).join("\n")}
    </fieldset>
    <label for="fb-body">${T("내용", "Message")}</label>
    <textarea id="fb-body" required maxlength="5000" placeholder="${T("발생한 문제나 필요한 기능을 구체적으로 작성해 주시기 바랍니다.", "Describe the problem or the feature you would like.")}"></textarea>
    <label for="fb-email">${T("회신 이메일 <small>(선택)</small>", "Email for a reply <small>(optional)</small>")}</label>
    <input type="email" id="fb-email" autocomplete="email" aria-describedby="fb-email-note">
    <p class="note" id="fb-email-note">${T("회신 용도로만 사용하며 공개하지 않습니다.", "Used only to reply to you, and never made public.")}</p>
    <input type="text" id="fb-trap" class="trap" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="btn" type="submit" id="fb-send">${T("보내기", "Send")}</button>
    <p id="fb-result" role="status"></p>
  </form>
</section>`,
  });
}

let count = 0;
function write(lang, path, html) {
  const dir = join(ROOT, lang === "en" ? "en" : "", path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
  count++;
}
for (const lang of ["ko", "en"]) {
  write(lang, "", homePage(lang));
  for (const a of APPS) write(lang, a.id + "/", appPage(lang, a));
  write(lang, "about/", aboutPage(lang));
  write(lang, "support/", supportPage(lang));
}
console.log(`페이지 ${count}개를 만들었습니다.`);
