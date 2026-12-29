// alto의 앱 다운로드 페이지 스크립트 (index.html에서 불러옴)
(function () {
  "use strict";

  // 한국어(index.html)와 영어(en/index.html)가 이 스크립트를 함께 씁니다. <html lang>으로 문구를 고르고,
  // 아이콘 주소는 이 스크립트 위치를 기준으로 만들어 두 페이지 모두에서 맞게 합니다.
  var EN = document.documentElement.lang === "en";
  function T(ko, en) { return EN ? en : ko; }
  var BASE = new URL(".", document.currentScript.src).href;

  // 앱 이름과 소개. 태그 앞부분(예: altosmemo-v0.1.0 → altosmemo)으로 찾습니다.
  // 여기 있는 앱은 릴리스가 아직 없으면 「준비 중」으로 나오고, 첫 릴리스가 올라오면 다운로드 단추로 바뀝니다.
  // hidden: true인 앱은 릴리스가 있어도 이 페이지에 보이지 않습니다(릴리스·태그는 그대로 둠).
  // 여기에 없는 새 앱도 태그 규칙만 지키면 태그 앞부분을 이름으로 해서 자동으로 나옵니다.
  // color는 앱 아이콘의 대표색(밝은 화면), dark는 어두운 화면에서 읽히도록 밝힌 같은 계열 색입니다.
  // icon은 앱 이름 앞에 보이는 아이콘 그림(icons/ 폴더). 각 앱 저장소의 실제 앱 아이콘에서 가져옵니다.
  // shots는 휴대폰 화면 이미지의 제목들입니다. 그림은 shots/ko, shots/en 폴더의 「앱id-번호.webp」(크게 보기 720×1280)와
  // 「앱id-번호-s.webp」(섬네일 240×427)이고, 제목 순서가 번호 순서입니다. 원본은 각 앱 저장소 store 폴더의 폰용 스토어 이미지입니다.
  var APPS = [
    { id: "altosmemo",       name: "altosMEMO",       icon: "icons/altosmemo.svg?v=gradient1",     color: "#DC1784", dark: "#E972B4",
      desc: T("Windows PC와 Android 기기에서 동기화되는 메모 앱입니다. PC와 폰 어디서 수정하든 실시간으로 동기화 됩니다. 메모 별로 비밀번호를 걸 수도 있고, 인터넷이 끊겨도 기기에 저장해 두었다가 연결되면 동기화됩니다. PC 버전은 Microsoft Store에서 설치하며, 메모를 바탕화면에 스티키 메모처럼 붙여놓을 수도 있습니다.",
                "A memo app that syncs between Windows PCs and Android devices. Whether you edit on your PC or your phone, changes sync in real time. You can lock individual memos with a password, and when you are offline, memos are saved on the device and synced once you reconnect. Install the PC version from Microsoft Store, and pin memos to your desktop like sticky notes."),
      shots: T(["메모끼리 저절로 연결", "제목만 써도 척척 이어져요", "내 손으로 쓱쓱 꾸며요", "글씨도 내 취향대로", "탭마다 고르는 16가지 색", "PC에서 쓰고 폰에서 이어서", "메모 하나도 앱 전체도 잠금", "밤에도 편하게, 검색은 빠르게"],
               ["Notes link on their own", "Type a title, get a link", "Make it your own", "Type in your style", "16 colors for your tabs", "Start on PC, finish on phone", "Lock one note or the whole app", "Easy at night, quick to search"]),
      store: { id: "9NKQLM8GFXBJ", version: "1.0.0" },   // PC판은 Microsoft Store로만 배포(릴리스 파일은 보여 주지 않음)
      mobile: { version: "0.4.3", play: "com.leealto.altosmemo", search: "altosMEMO",
        desc: T("Android 휴대폰용 altosMEMO입니다. PC 버전과 같은 계정(구글 또는 이메일)으로 로그인하면 PC와 폰의 메모가 바로 동기화됩니다. 메모 제목이나 연결 단어로 메모끼리 이어지고, 비밀번호로 잠근 메모는 지문이나 화면 잠금으로 열 수 있습니다. 광고는 없습니다.",
                "altosMEMO for Android phones. Sign in with the same account as the PC version (Google or email) and your memos sync between your PC and phone right away. Memos link to each other by title or linked words, and you can open password-locked memos with your fingerprint or screen lock. No ads.") } },
    { id: "altospdf",        name: "altosPDF",        icon: "icons/altospdf.svg?v=gradient1",      color: "#DC1784", dark: "#E972B4",
      desc: T("설치 없이 실행할 수 있는 파워풀한 PDF 문서 뷰어 & 편집기입니다. 기존 글자의 수정이나 새로운 글 추가가 가능합니다. 형광펜 기능이나 쪽 편집은 물론, 탐색기에서 오른 버튼 메뉴로 PDF 문서 병합, 이미지들을 PDF 문서로 만들 수도 있습니다. 어떤 광고도 없습니다.",
                "A powerful PDF viewer and editor that runs without installation. You can edit existing text and add new text. Along with highlighting and page editing, you can merge PDFs or turn images into a PDF from the right-click menu in File Explorer. No ads at all."),
      shots: T(["광고 없이 바로 읽는 PDF", "보던 문서를 한눈에", "작은 글씨도 크게, 또렷하게", "한 번 탭해 전체 화면으로", "긴 문서도 원하는 쪽으로", "가로로 돌려 슬라이드를 크게", "길게 눌러 파일 관리"],
               ["PDFs, without the ads", "Recent files at a glance", "Zoom in on the details", "One tap to go full screen", "Jump to any page", "Give slides more room", "Press and hold to manage files"]),
      mobile: { version: "1.2.11", play: "com.leealto.altospdf", search: "altosPDF",
        desc: T("Android 휴대폰·태블릿용 가벼운 PDF 뷰어입니다. 광고와 로그인이 없고 인터넷 권한도 없어 어떤 정보도 수집하지 않습니다. 문서·다운로드 폴더의 PDF를 바로 열고, 두 손가락 확대, 페이지 이동, 비밀번호가 걸린 PDF 열기, 공유와 인쇄를 할 수 있습니다. PDF 편집은 PC 버전에서 할 수 있습니다.",
                "A light PDF viewer for Android phones and tablets. No ads, no sign-in and no internet permission, so it collects no information. Open PDFs in your Documents and Download folders, pinch to zoom, jump to a page, open password-protected PDFs, and share or print. To edit PDFs, use the PC version.") } },
    // shotsWide: true면 PC 화면용 가로 이미지(크게 보기 1920×1200, 섬네일 480×300).
    { id: "winsnaplayout",   name: "altosSNAP",   shotsWide: true,
      shots: T(["흩어진 창들을 한 번에 제자리로", "자동 정렬도, 수동 정렬도 모두", "원하는 배치를 9개까지 저장"],
               ["Messy windows, back in place", "Auto-arrange, or fine-tune by hand", "Save up to 9 layouts"]),
        icon: "icons/winsnaplayout.svg?v=gradient1", color: "#DC1784", dark: "#E972B4",
      desc: T("모니터 안에 어지럽게 흩어진 앱 창들을 내가 원하는 모양대로 저장하고 바로 바꿀 수 있는 가벼운 Window용 유틸리티입니다. 설치도 필요 없고 광고도 없습니다. 모니터를 2대 이상 사용한다면 모니터 별로 저장합니다. 강력한 자동정렬 창 기능도 있고, 숫자키에 최대 9개의 상태를 저장할 수 있습니다.",
                "A lightweight Windows utility that saves the arrangement of app windows scattered across your monitor exactly the way you like and switches to it instantly. No installation and no ads. If you use two or more monitors, layouts are saved per monitor. It also has a powerful automatic window arrangement feature, and you can store up to 9 layouts on the number keys.") },
    // 모바일 전용 앱(PC 버전 없음). 정식 출시되면 mobile.desc 끝의 비공개 테스트 안내 문장을 지웁니다.
    // playOnly: true인 앱은 파일 없는 릴리스(태그 altostimer-vX.Y.Z)도 버전 표시에 씁니다. 다운로드는 Play에서만 합니다.
    { id: "altostimer",      name: "altosTimer",      playOnly: true,      icon: "icons/altostimer.svg?v=gradient1",    color: "#DC1784", dark: "#E972B4",
      desc: T("요리할 때, 일할 때, 운동할 때 두루 쓰는 Android용 다목적 타이머입니다. 물 끓이기 → 면 삶기처럼 순서가 있는 일을 최대 5단계까지 이어서 안내하고, 단계가 끝나면 다음 단계로 자동으로 넘어갑니다. 자주 쓰는 타이머는 32개까지 저장할 수 있습니다. 어떤 광고도 없습니다.",
                "A multipurpose timer for Android, made for cooking, work and workouts. It walks you through up to 5 steps in a row, such as boiling water and then cooking noodles, and moves to the next step on its own. You can save up to 32 timers. No ads at all."),
      shots: T(["한 번 누르면, 5단계까지", "요리도, 일도, 운동도", "기분 따라 고르는 10가지 테마", "NO 광고, NO 배너", "진행 중에도 바로 +1분", "나만의 순서를 만드세요"],
               ["One tap. Up to 5 steps.", "Cook. Work. Work out.", "10 themes for every mood", "Zero ads. Zero banners.", "Need more time? Just add it.", "Build your own routine"]),
      mobile: { play: "com.leealto.altostimer", search: "altosTimer",
        desc: T("Android 휴대폰·폴더블·태블릿용 altosTimer입니다. 광고와 로그인이 없고 인터넷 권한도 없어 어떤 정보도 수집하지 않습니다. 다른 앱을 쓰는 동안에도 타이머가 계속 진행되고, 진행 중에 남은 시간을 늘리거나 줄일 수 있습니다. 소리, 진동, 무음도 실행 화면에서 바로 바꿀 수 있습니다. 지금은 정식 출시 전 비공개 테스트 중이라 테스트 참여자만 설치할 수 있습니다.",
                "altosTimer for Android phones, foldables and tablets. No ads, no sign-in and no internet permission, so it collects no information. Timers keep running while you use other apps, and you can add or remove time as they run. Switch between sound, vibrate and silent right on the timer screen. It is currently in closed testing before its public release, so only registered testers can install it.") } },
    { id: "altospdf-mobile", hidden: true }   // Play 스토어로 배포하므로 이 페이지에는 싣지 않음
  ];

  var REPO = "leealto/releases";
  // 보안: 다운로드 단추는 이 저장소의 릴리스 파일 주소일 때만 만듭니다(다른 주소로 가는 링크는 무시).
  var DL_PREFIX = "https://github.com/" + REPO + "/releases/download/";
  var TAG_RE = /^(.+)-v(\d+)\.(\d+)\.(\d+)$/;  // 앱이름-vX.Y.Z (예비판 꼬리표가 붙은 태그는 제외)
  var box = document.getElementById("apps");

  // 단추로 보여 줄 파일인지와, 한 앱에 파일이 여러 개일 때 구분할 짧은 이름을 정합니다.
  function kindOf(name) {
    var n = name.toLowerCase();
    if (/\.(sig|sha256|json|txt|blockmap)$/.test(n)) return null;      // 검증·정보 파일은 숨김
    if (/\.(nsis|msi)\.zip$/.test(n)) return null;                     // Tauri 자동 업데이트용 묶음은 숨김
    if (n.endsWith(".apk")) return "Android";
    if (n.endsWith(".msi")) return "Windows .msi";
    if (n.endsWith(".exe")) return "Windows";
    if (n.endsWith(".zip")) return "ZIP";
    if (n.endsWith(".dmg")) return "macOS";
    return T("파일", "File");
  }

  function usable(a) {
    return kindOf(a.name) && typeof a.browser_download_url === "string" &&
           a.browser_download_url.indexOf(DL_PREFIX) === 0;
  }

  function sizeText(bytes) {
    if (!bytes) return "";
    var mb = bytes / 1048576;
    return mb >= 1 ? mb.toFixed(mb >= 10 ? 0 : 1) + " MB" : Math.max(1, Math.round(bytes / 1024)) + " KB";
  }

  function newer(a, b) {
    for (var i = 0; i < 3; i++) if (a.v[i] !== b.v[i]) return a.v[i] > b.v[i];
    return false;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // 모바일 버전: PC 다운로드 단추 옆의 「모바일 버전 다운로드」 펼침 단추와, 펼치면 가는 선 아래에 나오는 칸.
  // 칸에는 모바일 소개, Play 스토어 QR 코드(qr/ 폴더의 SVG), 검색 안내, 「Google Play에서 열기」 단추가 들어갑니다.
  // 휴대폰처럼 좁은 화면에서는 style.css가 순서를 바꿔 「Google Play에서 열기」를 먼저, QR 코드는 작게 보여 줍니다.
  // 스토어 주소는 Google Play 앱 ID로만 만듭니다.
  var SVG_NS = "http://www.w3.org/2000/svg";
  function icon(paths, fill) {
    var s = document.createElementNS(SVG_NS, "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("aria-hidden", "true");
    if (fill) s.setAttribute("class", "fill");
    paths.forEach(function (d) {
      var p = document.createElementNS(SVG_NS, "path");
      p.setAttribute("d", d);
      s.appendChild(p);
    });
    return s;
  }
  var ICON_DOWN = ["M12 4v11", "M7 10l5 5 5-5", "M5 20h14"];
  var ICON_PHONE = ["M8.5 2.5h7a2.5 2.5 0 0 1 2.5 2.5v14a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 19V5a2.5 2.5 0 0 1 2.5-2.5z", "M11 18.5h2"];
  var ICON_CHEVRON = ["M6 9l6 6 6-6"];
  var ICON_PLAY = ["M5 3.5v17a1 1 0 0 0 1.5.86l14-8.5a1 1 0 0 0 0-1.72l-14-8.5A1 1 0 0 0 5 3.5z"];

  function mobilePanel(info) {
    var m = info.mobile;
    var panel = el("div", "mobile");
    panel.id = "mobile-" + info.id;
    panel.hidden = true;
    var text = el("div", "m-text");
    text.appendChild(el("div", "m-label", "ANDROID · GOOGLE PLAY"));
    text.appendChild(el("p", "m-desc", m.desc));
    var search = el("p", "m-search");
    search.appendChild(el("span", "wide-only", T("휴대폰 카메라로 QR 코드를 비추면 Play 스토어가 열립니다. ",
                                                 "Point your phone's camera at the QR code to open the Play Store. ")));
    search.appendChild(document.createTextNode(T("Play 스토어에서 ", "You can also search for ")));
    search.appendChild(el("b", "term", m.search));
    search.appendChild(document.createTextNode(T("를 검색해도 됩니다.", " in the Play Store.")));
    text.appendChild(search);
    var actions = el("div", "m-actions");
    var a = el("a", "play-link");
    a.href = "https://play.google.com/store/apps/details?id=" + encodeURIComponent(m.play);
    a.target = "_blank";
    a.rel = "noopener";
    a.appendChild(icon(ICON_PLAY, true));
    a.appendChild(document.createTextNode("Google Play"));
    actions.appendChild(a);
    actions.appendChild(el("span", "m-note", T("Android 전용입니다. 아이폰용은 아직 없습니다.", "Android only. There is no iPhone version yet.")));
    text.appendChild(actions);
    panel.appendChild(text);
    var fig = el("figure", "qr");
    var img = el("img");
    img.src = BASE + "qr/" + info.id + "-play.svg";
    img.alt = T(info.name + " Google Play 스토어 주소 QR 코드", "QR code for " + info.name + " on Google Play");
    img.width = 152;
    img.height = 152;
    fig.appendChild(img);
    var cap = el("figcaption");
    cap.appendChild(el("span", "wide-only", T("카메라로 비춰 보세요", "Scan with your camera")));
    cap.appendChild(el("span", "narrow-only", T("다른 휴대폰에 설치하려면 그 휴대폰 카메라로 이 QR 코드를 비추세요. Android 전용이며 아이폰용은 아직 없습니다.",
                                                "To install on another phone, scan this QR code with that phone's camera. Android only; no iPhone version yet.")));
    fig.appendChild(cap);
    panel.appendChild(fig);
    return panel;
  }

  // 휴대폰 화면 이미지: 카드에는 섬네일 한 줄만 두고, 누르면 화면 전체에 크게 보여 줍니다.
  // <dialog>를 써서 Esc로 닫기, 초점 가두기, 닫은 뒤 원래 섬네일로 초점 되돌리기를 브라우저에 맡깁니다.
  var ICON_PREV = ["M15 5l-7 7 7 7"];
  var ICON_NEXT = ["M9 5l7 7-7 7"];
  var ICON_CLOSE = ["M6 6l12 12", "M18 6L6 18"];

  // 기기별 대표 이미지. 숫자는 기존 스토어 이미지 번호입니다.
  const showcases = {
    altosmemo: {
      sync: [T("PC에서 쓰던 메모를 휴대폰에서 그대로 이어 쓰세요.", "Start on your PC and keep writing on your phone."), "altosmemo-pc.png", "altosmemo-phone.png"],
      Windows: [T("자주 보는 메모는 바탕화면에 붙여 두세요.", "Pin frequently used notes to your desktop."), "altosmemo-pc.png"],
      Android: [T("PC와 동기화하고, 메모를 연결하고, 중요한 메모는 잠그세요.", "Sync with your PC, link notes and lock private ones."), 6, 1, 7]
    },
    altospdf: {
      Windows: [T("PDF에 글자를 추가하고 페이지를 정리하거나 형광펜으로 표시하세요.", "Add text, organize pages and highlight passages."), "altospdf-04-add-text.png", "altospdf-02-organize.png", "altospdf-03-highlight.png"],
      Android: [T("광고 없이 읽고 작은 글자를 확대하거나 원하는 쪽으로 이동하세요.", "Read ad-free, zoom in and jump to any page."), 1, 3, 5]
    },
    winsnaplayout: { Windows: [T("흩어진 창을 한 번에 정리하고 최대 9개 배치를 저장하세요.", "Arrange your windows and save up to nine layouts."), 1, 3] },
    altostimer: { Android: [T("최대 5단계를 이어서 실행하세요. 현재 비공개 테스트 참여자만 설치할 수 있습니다.", "Run up to five steps in sequence. Installation is currently limited to closed testers."), 1, 6, 5] }
  };
  const captions = {
    "altosmemo-pc.png": T("PC 메모 목록", "Desktop notes"),
    "altosmemo-phone.png": T("휴대폰 메모 목록", "Phone notes"),
    "altospdf-04-add-text.png": T("글자 추가", "Add text"),
    "altospdf-02-organize.png": T("페이지 정리", "Organize pages"),
    "altospdf-03-highlight.png": T("형광펜 표시", "Highlight text")
  };
  function gallery(info, mode, entries) {
    const wrap = el("div", "gallery " + mode);
    const items = entries.map(x => ({
      file: typeof x === "number" ? info.id + "-" + x : x,
      label: typeof x === "number" ? info.shots[x - 1] : captions[x]
    }));
    items.forEach((item, i) => {
      if (mode === "sync" && i) wrap.appendChild(icon(["M2 8h20l-5-5","M22 16H2l5 5"]));
      const wide = mode === "Windows" || (mode === "sync" && !i);
      const view = { name: info.name + " · " + (wide ? "Windows" : "Android"), icon: info.icon,
        shotsWide: wide, items: mode === "sync" ? [item] : items };
      view.shots = view.items.map(x => x.label);
      const button = el("button", "preview");
      const img = el("img");
      img.alt = item.label;
      img.loading = "lazy";
      img.src = shotUrl(view, mode === "sync" ? 0 : i, true);
      button.appendChild(img);
      button.onclick = () => viewer().open(view, mode === "sync" ? 0 : i);
      wrap.appendChild(button);
    });
    return wrap;
  }
  function shotUrl(info, i, small) {
    const file = info.items[i].file;
    return BASE + "shots/" + (EN ? "en/" : "ko/") + file +
      (file.endsWith(".png") ? "" : small ? "-s.webp" : ".webp");
  }
  const cards = [];
  function setupFilters() {
    const bar = el("div", "filterbar");
    const search = el("input");
    search.type = "search";
    search.placeholder = T("앱 이름이나 기능 검색", "Find an app or feature");
    search.setAttribute("aria-label", search.placeholder);
    const empty = el("p", "status", T("검색 결과가 없습니다.", "No matching apps."));
    let active = "";
    function update() {
      cards.forEach(c => {
        c.card.hidden = !!(active && !c.modes.includes(active)) ||
          !c.key.includes(search.value.trim().toLowerCase());
      });
      empty.hidden = cards.some(c => !c.card.hidden);
    }
    ["", "Windows", "Android"].forEach(mode => {
      const b = el("button", "choice", mode || T("전체", "All"));
      b.setAttribute("aria-pressed", String(!mode));
      b.onclick = () => {
        active = mode;
        bar.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        cards.forEach(c => c.select(mode));
        update();
      };
      bar.appendChild(b);
    });
    search.oninput = update;
    bar.appendChild(search);
    box.before(bar);
    box.appendChild(empty);
    update();
  }
  // Google Play Console의 앱 다운로드 크기(ARMv8, XXXHDPI).
  // 비공개 Timer는 같은 화면 밀도의 한국어 Android 15용 bundletool 추정치.
  const phoneSizes = {
    "altosmemo@0.4.3": "7.45",
    "altospdf@1.2.11": "12.8",
    "altostimer@1.0.1": "10.2"
  };

  function installCard(info, card, head, links, msg, tags, release, files) {
    const version = release && release.v.join(".");
    const metadata = el("div", "release-info");
    const pcVersion = el("span", "ver");
    const phoneVersion = el("span", "ver");
    if (info.store) {
      pcVersion.textContent = "Windows v" + info.store.version;
      metadata.appendChild(pcVersion);
    } else if (version && !info.playOnly) {
      const size = files.length === 1 && sizeText(files[0].size);
      pcVersion.textContent = (showcases[info.id] ? "Windows " : "") + "v" + version + (size ? " · " + size : "");
      metadata.appendChild(pcVersion);
    }
    if (info.mobile) {
      const playVersion = info.playOnly ? version : info.mobile.version;
      const mb = phoneSizes[info.id + "@" + playVersion];
      const reference = info.id === "altostimer" && playVersion === "1.0.1";
      phoneVersion.textContent = (reference ? T("Android 참고용 ", "Android reference ") : "Android ") + (playVersion ? "v" + playVersion : "Google Play") +
        (mb ? T(" · 일반폰 약 ", " · Phone ~") + mb + " MB" : "");
      if (mb) phoneVersion.title = T("일반 스마트폰 기준 예상 다운로드 용량", "Estimated download size on a standard phone");
      metadata.appendChild(phoneVersion);
    }
    head.querySelector(".app-main").appendChild(metadata);
    const data = Object.hasOwn(showcases, info.id) ? showcases[info.id] : null;
    const modes = data ? Object.keys(data) : tags;
    const tabs = el("div", "device-tabs");
    const media = el("div");
    const copy = el("p", "pitch");
    const about = el("details", "extra");
    about.appendChild(el("summary", null, T("기능 및 설치 안내", "Features and installation")));
    const pc = el("p", "desc", info.desc);
    const panel = info.mobile && mobilePanel(info);
    const play = panel && panel.querySelector("a");
    if (play) links.appendChild(play);
    about.appendChild(pc);
    if (panel) about.appendChild(panel);
    function select(mode) {
      if (!data) return;
      if (!data[mode]) mode = modes[0];
      const [text, ...entries] = data[mode];
      Array.from(tabs.children).forEach((b,i) => b.setAttribute("aria-pressed", String(modes[i] === mode)));
      media.replaceChildren(gallery(info, mode, entries));
      copy.textContent = text;
      pc.hidden = mode === "Android";
      if (panel) panel.hidden = mode === "Windows";
      Array.from(links.children).forEach(x => x.hidden = x === play ? mode === "Windows" : mode === "Android");
      pcVersion.hidden = mode === "Android";
      phoneVersion.hidden = mode === "Windows";
      msg.classList.remove("show");
    }
    if (data) modes.forEach(mode => {
      const label = mode === "sync" ? T("실시간 연동", "Live sync") : mode;
      const b = el(modes.length > 1 ? "button" : "span", "choice", label);
      if (modes.length > 1) b.onclick = () => select(mode);
      tabs.appendChild(b);
    });
    if (data) card.append(tabs, media);
    card.append(head, copy, links, msg);
    if (info.desc || panel) card.appendChild(about);
    select("");
    cards.push({ card, modes, select, key: [info.name, info.desc, info.mobile?.desc, ...modes].join(" ").toLowerCase() });
  }
  var theViewer = null;
  function viewer() {
    if (theViewer) return theViewer;
    var info, at = 0;
    var dlg = el("dialog", "viewer");
    dlg.setAttribute("aria-label", T("이미지 크게 보기", "Image viewer"));

    function round(cls, paths, name, act) {
      var b = el("button", "v-btn " + cls);
      b.type = "button";
      b.setAttribute("aria-label", name);
      b.appendChild(icon(paths));
      b.addEventListener("click", act);
      return b;
    }
    // 양옆의 흐린 이미지는 마우스용 덤이라 Tab 순서와 화면 읽기에서 뺍니다(화살표 단추와 같은 동작).
    function side(act) {
      var b = el("button", "v-side");
      b.type = "button";
      b.tabIndex = -1;
      b.setAttribute("aria-hidden", "true");
      var im = el("img");
      im.alt = "";
      b.appendChild(im);
      b.addEventListener("click", act);
      return b;
    }
    function go(d) { at = (at + d + info.shots.length) % info.shots.length; show(); }
    function prev() { go(-1); }
    function next() { go(1); }

    var head = el("div", "v-head");
    var ic = el("img", "v-icon");
    ic.alt = "";
    var name = el("b");
    var count = el("span");
    var names = el("div", "v-names");
    names.appendChild(name);
    names.appendChild(count);
    head.appendChild(ic);
    head.appendChild(names);
    head.appendChild(round("v-close", ICON_CLOSE, T("닫기", "Close"), function () { dlg.close(); }));

    var stage = el("div", "v-stage");
    var left = side(prev), right = side(next);
    var big = el("img", "v-img");
    stage.appendChild(left);
    stage.appendChild(round("v-prev", ICON_PREV, T("이전 이미지", "Previous image"), prev));
    stage.appendChild(big);
    stage.appendChild(round("v-next", ICON_NEXT, T("다음 이미지", "Next image"), next));
    stage.appendChild(right);
    var cap = el("p", "v-cap");
    cap.setAttribute("aria-live", "polite");

    dlg.appendChild(head);
    dlg.appendChild(stage);
    dlg.appendChild(cap);
    document.body.appendChild(dlg);

    function show() {
      var n = info.shots.length;
      // 큰 그림이 내려받아지는 동안에는 이미 받아 둔 섬네일을 바탕에 깔아 빈 화면이 보이지 않게 합니다.
      big.style.backgroundImage = 'url("' + shotUrl(info, at, true) + '")';
      big.src = shotUrl(info, at);
      big.alt = info.name + ": " + info.shots[at];
      left.firstChild.src = shotUrl(info, (at - 1 + n) % n);
      right.firstChild.src = shotUrl(info, (at + 1) % n);
      count.textContent = (at + 1) + " / " + n;
      cap.textContent = info.shots[at];
    }

    dlg.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft") { ev.preventDefault(); prev(); }
      if (ev.key === "ArrowRight") { ev.preventDefault(); next(); }
    });
    // 이미지와 단추 밖의 빈 곳을 누르면 닫습니다.
    dlg.addEventListener("click", function (ev) {
      if (ev.target === dlg || ev.target === stage) dlg.close();
    });
    dlg.addEventListener("close", function () { document.documentElement.classList.remove("viewer-open"); });
    // 손가락으로 옆으로 밀어 넘기기(두 손가락 확대 중에는 넘기지 않음)
    var x0 = null, y0 = 0;
    stage.addEventListener("touchstart", function (ev) {
      x0 = ev.touches.length === 1 ? ev.touches[0].clientX : null;
      y0 = ev.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener("touchend", function (ev) {
      if (x0 === null || ev.touches.length) { x0 = null; return; }
      var dx = ev.changedTouches[0].clientX - x0, dy = ev.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
    }, { passive: true });

    theViewer = {
      open: function (which, i) {
        info = which;
        at = i;
        ic.src = BASE + info.icon;
        name.textContent = info.name;
        dlg.classList.toggle("viewer-wide", !!info.shotsWide);
        dlg.classList.toggle("single", info.shots.length === 1);
        show();
        document.documentElement.classList.add("viewer-open");
        dlg.showModal();
      }
    };
    return theViewer;
  }

  function fail() {
    box.innerHTML = "";
    var p = el("p", "status", T("최신판 목록을 지금 불러오지 못했습니다. 잠시 뒤 다시 열거나 ",
                                 "The latest versions could not be loaded right now. Please try again later, or download them directly from the "));
    var a = el("a", null, T("GitHub 배포 목록", "GitHub releases list"));
    a.href = "https://github.com/" + REPO + "/releases";
    p.appendChild(a);
    p.appendChild(document.createTextNode(T("에서 직접 받아 주세요.", ".")));
    box.appendChild(p);
  }

  async function loadReleases() {
    var all = [];
    for (var page = 1; page <= 10; page++) {
      var res = await fetch("https://api.github.com/repos/" + REPO + "/releases?per_page=100&page=" + page,
                            { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) throw new Error("HTTP " + res.status);
      var list = await res.json();
      all = all.concat(list);
      if (list.length < 100) break;
    }
    return all;
  }

  function render(releases) {
    var latest = {};
    var playOnly = APPS.filter(function (a) { return a.playOnly; }).map(function (a) { return a.id; });
    releases.forEach(function (r) {
      if (r.draft || r.prerelease) return;
      var m = TAG_RE.exec(r.tag_name || "");
      if (!m) return;
      var item = { id: m[1], v: [+m[2], +m[3], +m[4]], r: r };
      var files = (r.assets || []).filter(usable);
      if (!files.length && playOnly.indexOf(item.id) < 0) return;
      if (!latest[item.id] || newer(item, latest[item.id])) latest[item.id] = item;
    });

    var known = APPS.map(function (a) { return a.id; });
    var ids = APPS.filter(function (a) { return !a.hidden; }).map(function (a) { return a.id; })
      .concat(Object.keys(latest).filter(function (id) { return known.indexOf(id) < 0; }).sort());

    box.innerHTML = "";
    if (!ids.length) { fail(); return; }

    ids.forEach(function (id) {
      var info = APPS.filter(function (a) { return a.id === id; })[0] || { id: id, name: id, desc: "" };
      var it = info.store ? null : latest[id];   // Microsoft Store로 배포하는 앱은 릴리스 파일을 쓰지 않음
      var files = it ? it.r.assets.filter(usable) : [];
      if (id === "winsnaplayout") {
        var executable = files.filter(function (asset) { return asset.name === "altosSNAP.exe"; });
        if (executable.length) files = executable;
      }

      // 카드: [아이콘] [이름·판·플랫폼 / 소개 / 단추들], 그 아래 내려받기 안내와 모바일 칸
      var card = el("article", "app");
      if (info.color) card.style.setProperty("--app-color", info.color);
      if (info.dark) card.style.setProperty("--app-color-dark", info.dark);
      var head = el("div", "app-head");
      if (info.icon) {
        var ic = el("img", "app-icon");
        ic.src = BASE + info.icon;
        ic.alt = "";            // 이름이 바로 옆에 있으므로 화면 읽기 프로그램에는 읽히지 않게 함
        ic.width = 56;
        ic.height = 56;
        head.appendChild(ic);
      }
      var main = el("div", "app-main");
      var title = el("div", "app-title");
      title.appendChild(el("h3", null, info.name));
      // 플랫폼 꼬리표: 받을 파일의 종류(Windows 등)와, 모바일 버전이 있으면 Android
      var tags = info.store ? ["Windows"] : [];
      files.forEach(function (a) {
        var k = kindOf(a.name);
        if (k && k.indexOf("Windows") === 0) k = "Windows";
        if (k && tags.indexOf(k) < 0) tags.push(k);
      });
      if (info.mobile && tags.indexOf("Android") < 0) tags.push("Android");
      if (!Object.hasOwn(showcases, id)) tags.forEach(function (t) { title.appendChild(el("span", "tag", t)); });
      main.appendChild(title);


      var links = el("div", "links");
      var msg = el("p", "dl-msg");
      msg.setAttribute("role", "status");
      if (info.store) {
        var ms = el("a", "btn-main");
        ms.href = "https://apps.microsoft.com/detail/" + encodeURIComponent(info.store.id);
        ms.target = "_blank";
        ms.rel = "noopener";
        ms.appendChild(icon(ICON_DOWN));
        ms.appendChild(document.createTextNode("Microsoft Store"));
        links.appendChild(ms);
      }
      if (!it && !info.mobile && !info.store) {   // 모바일 전용 앱은 「준비 중」 대신 모바일 단추만 보여 줌
        links.appendChild(el("span", "soon", T("준비 중", "Coming soon")));
      }
      files.forEach(function (a) {
        // 단추 이름은 「PC 버전 다운로드」와 용량. 한 앱에 파일이 둘 이상이면 무엇인지(Windows·Android 등)로 구분합니다.
        var link = el("a", "btn-main");
        link.href = a.browser_download_url;
        link.title = a.name;
        link.appendChild(icon(ICON_DOWN));
        link.appendChild(document.createTextNode(files.length > 1 ? kindOf(a.name) + " " + T("다운로드", "Download")
                                                                  : T("PC 버전 다운로드", "Download for PC")));
        if (files.length > 1) link.appendChild(el("small", null, sizeText(a.size)));
        // 내려받기는 브라우저가 조용히 시작하므로, 누른 것을 알 수 있게 단추 아래에 짧은 안내를 띄웁니다.
        // 브라우저마다(저장 위치를 묻는지 등) 다르게 동작하므로 어느 브라우저에도 맞는 말만 씁니다.
        link.addEventListener("click", function () {
          msg.textContent = "";
          msg.appendChild(el("strong", null, a.name + " (" + sizeText(a.size) + ")"));
          msg.appendChild(document.createTextNode(T(" 내려받기를 시작했습니다. 진행 상황은 브라우저의 다운로드 목록에서 확인하세요.",
                                                    " download started. Check your browser's download list for progress.")));
          msg.classList.add("show");
        });
        links.appendChild(link);
      });
      head.appendChild(main);
      installCard(info, card, head, links, msg, tags, it, files);
      box.appendChild(card);
    });
    setupFilters();
  }

  loadReleases().then(render).catch(fail);
})();

(function () {
  "use strict";

  var EN = document.documentElement.lang === "en";
  function T(ko, en) { return EN ? en : ko; }

  // 요구사항 보내기: 개발자의 Google 설문지 「alto의 App에 의견 보내기」로 바로 보냅니다(서버 없음).
  // 설문지 질문을 바꾸면 entry 번호와 앱 선택지(위 체크박스 value)를 설문지와 똑같이 맞춰야 합니다.
  // 답장 받을 이메일은 설문지에 따로 질문이 없어서, 적은 경우 의견 끝에 붙여 보냅니다.
  var FORM = {
    action: "https://docs.google.com/forms/d/e/1FAIpQLSdb0eD7PL-BMx1nm0_X65dcJrjxanjL27ouYUPXHl91AYl2eg/formResponse",
    view:   "https://docs.google.com/forms/d/e/1FAIpQLSdb0eD7PL-BMx1nm0_X65dcJrjxanjL27ouYUPXHl91AYl2eg/viewform",
    app:  "entry.1654047421",   // 앱을 골라 주세요. (체크박스, 필수)
    body: "entry.1407611722"    // 의견을 자유롭게 적어 주세요. (장문형, 필수)
  };
  if (!FORM.action || !FORM.app || !FORM.body) return;

  var form = document.getElementById("fb-form");
  var result = document.getElementById("fb-result");
  var send = document.getElementById("fb-send");
  document.getElementById("fb-soon").hidden = true;
  form.hidden = false;

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var apps = [].slice.call(form.querySelectorAll('input[name="fb-app"]:checked')).map(function (c) { return c.value; });
    var body = document.getElementById("fb-body").value.trim();
    var email = document.getElementById("fb-email").value.trim();
    if (!apps.length) { result.textContent = T("앱을 하나 이상 골라 주세요.", "Please choose at least one app."); return; }
    if (!body) { result.textContent = T("요구사항을 적어 주세요.", "Please write your request."); return; }
    if (document.getElementById("fb-trap").value) { result.textContent = T("보냈습니다. 고맙습니다.", "Sent. Thank you."); form.reset(); return; }

    var data = new URLSearchParams();
    apps.forEach(function (a) { data.append(FORM.app, a); });
    data.append(FORM.body, email ? body + "\n\n[답장 받을 이메일] " + email : body);

    send.disabled = true;
    result.textContent = T("보내는 중입니다…", "Sending…");
    fetch(FORM.action, { method: "POST", mode: "no-cors", body: data })
      .then(function () {
        result.textContent = T("보냈습니다. 고맙습니다.", "Sent. Thank you.");
        form.reset();
      })
      .catch(function () {
        result.textContent = T("보내지 못했습니다. 잠시 뒤 다시 시도하거나 위 연락처로 보내 주세요.",
                               "Could not send. Please try again later or use the contact above.");
        if (FORM.view) {
          var a = document.createElement("a");
          a.href = FORM.view; a.target = "_blank"; a.rel = "noopener";
          a.textContent = T(" 설문지에서 직접 보내기", " Send it from the form directly");
          result.appendChild(a);
        }
      })
      .then(function () { send.disabled = false; });
  });
})();
