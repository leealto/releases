// alto의 앱 다운로드 사이트 스크립트. 모든 페이지가 함께 씁니다.
// 페이지는 스크립트 없이도 읽고 내려받을 수 있으며, 여기서는 최신 버전 반영·화면 크게 보기·의견 보내기만 맡습니다.
(function () {
  "use strict";
  const EN = document.documentElement.lang === "en";
  const T = (ko, en) => EN ? en : ko;
  const REPO = "leealto/releases";
  // 보안: 이 저장소의 릴리스 파일 주소만 다운로드 링크로 씁니다.
  const DOWNLOADS = "https://github.com/" + REPO + "/releases/download/";
  const TAG = /^(.+)-v(\d+\.\d+\.\d+)$/;

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function newer(a, b) {
    const x = a.split(".").map(Number), y = b.split(".").map(Number);
    for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
    return false;
  }
  const sizeText = n => n >= 1048576 ? Math.round(n / 1048576) + " MB" : Math.round(n / 1024) + " KB";

  /* ── 최신 버전 반영 ──
     HTML에 적힌 버전보다 새 릴리스가 GitHub에 있으면 버전·날짜·용량·주소를 바꾸고 버전 기록에 더합니다.
     접속하지 못하면 HTML에 적힌 내용이 그대로 남습니다. */
  const CACHE = "alto-releases";
  async function loadReleases() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(CACHE));
      if (saved && Date.now() - saved.at < 600000) return saved.list;
    } catch (e) { /* 저장소를 쓸 수 없으면 새로 읽음 */ }
    const list = [];
    for (let page = 1; page <= 10; page++) {
      const res = await fetch("https://api.github.com/repos/" + REPO + "/releases?per_page=100&page=" + page,
                              { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const items = await res.json();
      items.forEach(r => {
        const m = !r.draft && !r.prerelease && TAG.exec(r.tag_name || "");
        if (!m) return;
        list.push({ tag: m[1], v: m[2], date: (r.published_at || "").slice(0, 10), body: r.body || "",
          files: r.assets.map(a => ({ name: a.name, size: a.size, url: a.browser_download_url, sha: (a.digest || "").replace("sha256:", "") })) });
      });
      if (items.length < 100) break;
    }
    try { sessionStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), list })); } catch (e) { /* 무시 */ }
    return list;
  }
  // 한 앱의 릴리스를 최신순으로. file을 주면 그 파일이 있는 릴리스만 고르고, 없으면 태그만으로 셉니다.
  function versions(list, tag, file) {
    return list.filter(r => r.tag === tag).map(r => {
      const f = file && r.files.find(x => x.name === file && x.url.startsWith(DOWNLOADS));
      return { v: r.v, date: r.date, body: r.body, file: f || null };
    }).filter(r => !file || r.file).sort((a, b) => newer(a.v, b.v) ? -1 : 1);
  }
  function changeLines(body) {
    const lines = body.split(/\r?\n/).map(s => s.trim());
    const items = lines.filter(s => s.startsWith("- ")).map(s => s.slice(2));
    const text = items.length ? items : lines.filter(s => s && !s.startsWith("#")).slice(0, 1);
    return text.map(s => s.replace(/\*\*|`/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1"));
  }
  function historyItem(tag, r) {
    const li = el("li");
    li.dataset.v = r.v;
    const ver = el("div", "ver");
    ver.append(el("b", null, r.v), el("time", null, r.date));
    const changes = el("div", "changes");
    const ul = el("ul");
    if (EN) {   // GitHub의 변경 내용은 한국어이므로 영어 페이지에는 원문 링크만 둠
      const a = el("a", null, "Release notes (Korean)");
      a.href = "https://github.com/" + REPO + "/releases/tag/" + tag + "-v" + r.v;
      const item = el("li");
      item.append(a);
      ul.append(item);
    } else changeLines(r.body).forEach(s => ul.append(el("li", null, s)));
    changes.append(ul);
    if (r.file.sha) {
      const d = el("details");
      d.append(el("summary", null, "SHA-256"), el("code", null, r.file.sha));
      changes.append(d);
    }
    const a = el("a", "btn quiet", T("다운로드", "Download") + " ");
    a.href = r.file.url;
    a.append(el("small", null, sizeText(r.file.size)));
    li.append(ver, changes, a);
    return li;
  }
  function applyReleases(list) {
    document.querySelectorAll("[data-live]").forEach(e => {
      const top = versions(list, e.dataset.live, e.dataset.file)[0];
      if (top && newer(top.v, e.dataset.v)) e.textContent = top.v;
    });
    document.querySelectorAll(".panel[data-tag]").forEach(p => {
      const top = versions(list, p.dataset.tag, p.dataset.file)[0];
      if (!top || !newer(top.v, p.dataset.v)) return;
      const set = (f, text) => { const e = p.querySelector('[data-f="' + f + '"]'); if (e) e.textContent = text; };
      set("version", top.v);
      set("date", top.date);
      if (top.file) {
        set("size", sizeText(top.file.size));
        p.querySelector('[data-f="download"]').href = top.file.url;
      } else {
        const size = p.querySelector('[data-f="size"]');   // Play 용량은 버전마다 다르므로 새 버전에는 표시하지 않음
        if (size) size.parentElement.remove();
      }
    });
    const history = document.getElementById("history");
    if (history) {
      const live = versions(list, history.dataset.tag, history.dataset.file);
      if (!live.length) return;
      const first = history.querySelector(".history");
      const top = first.querySelector("[data-v]").dataset.v;
      // GitHub에서 삭제된 버전은 받을 수 없으므로 목록에서 뺌
      history.querySelectorAll("[data-v]").forEach(li => { if (!live.some(r => r.v === li.dataset.v)) li.remove(); });
      const older = history.querySelector(".older"), left = older.querySelectorAll("[data-v]").length;
      if (left) { const label = older.querySelector("summary"); label.textContent = label.textContent.replace(/\d+/, left); }
      else older.remove();
      first.prepend(...live.filter(r => newer(r.v, top)).map(r => historyItem(history.dataset.tag, r)));
    }
  }
  if (document.querySelector("[data-live], .panel[data-tag], #history")) loadReleases().then(applyReleases).catch(() => {});

  /* ── Microsoft Store 버전 반영 ──
     Store의 공개 상품 정보에서 패키지 이름(이름_1.13.1.0_x64__게시자)의 버전을 읽어, HTML에 적힌 버전보다 새로우면 바꿉니다.
     공식 문서가 없는 주소이므로 접속하지 못하거나 형식이 다르면 HTML에 적힌 내용이 그대로 남습니다. */
  const STORE_INFO = "https://displaycatalog.mp.microsoft.com/v7.0/products?market=US&languages=en-US&bigIds=";
  const STORE_CACHE = "alto-store:";
  async function loadStore(ids) {
    const key = STORE_CACHE + ids.join(",");
    try {
      const saved = JSON.parse(sessionStorage.getItem(key));
      if (saved && Date.now() - saved.at < 600000) return saved.found;
    } catch (e) { /* 저장소를 쓸 수 없으면 새로 읽음 */ }
    const res = await fetch(STORE_INFO + ids.join(","), { credentials: "omit", referrerPolicy: "no-referrer" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const found = {};
    (await res.json()).Products.forEach(p => p.DisplaySkuAvailabilities.forEach(s => (s.Sku.Properties.Packages || []).forEach(k => {
      const m = /_(\d+\.\d+\.\d+)\.\d+_/.exec(k.PackageFullName || "");
      if (m && (!found[p.ProductId] || newer(m[1], found[p.ProductId]))) found[p.ProductId] = m[1];
    })));
    try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), found })); } catch (e) { /* 무시 */ }
    return found;
  }
  const inStore = [...document.querySelectorAll("[data-store]")];
  if (inStore.length) loadStore([...new Set(inStore.map(e => e.dataset.store))]).then(found => inStore.forEach(e => {
    const v = found[e.dataset.store];
    if (v && newer(v, e.dataset.v)) e.textContent = v;
  })).catch(() => {});

  /* ── 설치 칸 ── */
  document.querySelectorAll('[data-f="download"]').forEach(a => a.addEventListener("click", () => {
    a.parentElement.querySelector('[data-f="started"]').hidden = false;
  }));
  // Windows에서는 웹 페이지의 설치 파일을 거치지 않도록 Store 앱을 바로 엶. 앱이 열리지 않는 PC를 위해 웹 페이지 링크를 함께 둠
  const STORE_PAGE = /^https:\/\/apps\.microsoft\.com\/detail\/([0-9A-Z]{12})$/;
  if (/Windows NT/.test(navigator.userAgent)) document.querySelectorAll(".panel a.btn").forEach(a => {
    const m = STORE_PAGE.exec(a.href);
    if (!m) return;
    const web = el("a", null, T("Store 앱이 열리지 않으면 웹 페이지에서 설치", "Store app didn't open? Install from the web page"));
    web.href = a.href;
    web.target = "_blank";
    web.rel = "noopener";
    const line = el("p", "note");
    line.append(web);
    a.after(line);
    a.href = "ms-windows-store://pdp/?ProductId=" + m[1];
    a.removeAttribute("target");
  });
  // Android 휴대폰으로 방문하면 Android 칸을 먼저 보여 줌
  const android = document.querySelector(".panels #android");
  if (android && /Android/i.test(navigator.userAgent)) android.parentElement.prepend(android);

  /* ── 화면 크게 보기 ── 닫기(Esc)와 초점 처리는 <dialog>가 맡습니다. */
  const shots = document.querySelector(".shots");
  if (shots && window.HTMLDialogElement) {
    const links = Array.from(shots.querySelectorAll("a"));
    const names = shots.dataset.viewer.split("|");
    const dlg = el("dialog", "viewer");
    const img = el("img");
    const cap = el("p");
    cap.setAttribute("aria-live", "polite");
    let at = 0;
    const show = i => {
      at = (i + links.length) % links.length;
      img.src = links[at].href;
      cap.textContent = links[at].textContent + "  " + (at + 1) + " / " + links.length;
      img.alt = links[at].textContent;
    };
    const button = (cls, path, name, act) => {
      const b = el("button", cls);
      b.type = "button";
      b.setAttribute("aria-label", name);
      const NS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("aria-hidden", "true");
      p.setAttribute("d", path);
      svg.append(p);
      b.append(svg);
      b.addEventListener("click", act);
      return b;
    };
    dlg.append(img, cap,
      button("prev", "M15 5l-7 7 7 7", names[0], () => show(at - 1)),
      button("next", "M9 5l7 7-7 7", names[1], () => show(at + 1)),
      button("close", "M6 6l12 12M18 6L6 18", names[2], () => dlg.close()));
    dlg.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") show(at - 1);
      if (e.key === "ArrowRight") show(at + 1);
    });
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    let x0 = null;   // 옆으로 밀어 넘기기(두 손가락 확대 중에는 넘기지 않음)
    dlg.addEventListener("touchstart", e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    dlg.addEventListener("touchend", e => {
      const dx = x0 === null || e.touches.length ? 0 : e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
    }, { passive: true });
    document.body.append(dlg);
    links.forEach((a, i) => a.addEventListener("click", e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      show(i);
      dlg.showModal();
    }));
  }

  /* ── 의견 보내기 ── 개발자의 Google 설문지 「alto의 App에 의견 보내기」로 바로 보냅니다(서버 없음).
     설문지 질문을 바꾸면 entry 번호와 앱 이름(체크박스 value)을 설문지와 똑같이 맞춰야 합니다.
     회신 이메일은 설문지에 질문이 없어서, 적은 경우 내용 끝에 붙여 보냅니다. */
  const form = document.getElementById("fb-form");
  if (form) {
    const FORM = "https://docs.google.com/forms/d/e/1FAIpQLSdb0eD7PL-BMx1nm0_X65dcJrjxanjL27ouYUPXHl91AYl2eg/";
    const FIELD_APP = "entry.1654047421", FIELD_BODY = "entry.1407611722";
    const result = document.getElementById("fb-result");
    const send = document.getElementById("fb-send");
    const boxes = Array.from(form.querySelectorAll('input[name="fb-app"]'));
    const asked = new URLSearchParams(location.search).get("app");
    boxes.forEach(b => { if (b.value === asked) b.checked = true; });
    form.hidden = false;
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const apps = boxes.filter(b => b.checked).map(b => b.value);
      const body = document.getElementById("fb-body").value.trim();
      const email = document.getElementById("fb-email").value.trim();
      if (!apps.length) { result.textContent = T("대상 앱을 하나 이상 선택해 주시기 바랍니다.", "Please choose at least one app."); return; }
      if (!body) { result.textContent = T("내용을 입력해 주시기 바랍니다.", "Please write a message."); return; }
      const sent = T("전송했습니다. 감사합니다.", "Sent. Thank you.");
      if (document.getElementById("fb-trap").value) { result.textContent = sent; form.reset(); return; }
      const data = new URLSearchParams();
      apps.forEach(a => data.append(FIELD_APP, a));
      data.append(FIELD_BODY, email ? body + "\n\n[답장 받을 이메일] " + email : body);
      send.disabled = true;
      result.textContent = T("전송 중입니다.", "Sending…");
      try {
        await fetch(FORM + "formResponse", { method: "POST", mode: "no-cors", body: data });
        result.textContent = sent;
        form.reset();
      } catch (err) {
        result.textContent = T("전송하지 못했습니다. 잠시 후 다시 시도하거나 위 이메일을 이용해 주시기 바랍니다. ", "Could not send. Please try again later or use the email address above. ");
        const a = el("a", null, T("설문지에서 직접 보내기", "Open the form directly"));
        a.href = FORM + "viewform";
        a.target = "_blank";
        a.rel = "noopener";
        result.append(a);
      }
      send.disabled = false;
    });
  }
})();
