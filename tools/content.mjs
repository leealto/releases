// alto의 앱 다운로드 사이트 내용. 문구, 버전, 이전 버전 기록은 모두 이 파일에서 고칩니다.
// 고친 뒤에는 저장소 폴더에서 `node tools/build.mjs`를 실행하면 한국어·영어 페이지가 함께 다시 만들어집니다.
// [한국어, 영어] 두 칸짜리 배열은 언어별 문구입니다.

export const SITE = {
  url: "https://leealto.github.io/releases/",
  repo: "leealto/releases",
  email: "devalto9@gmail.com",
};

const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=";
const MS_STORE = "https://apps.microsoft.com/detail/";

// windows.kind
//   "store": Microsoft Store에서 설치. 스토어에 새 버전이 공개되면 version을 고칩니다.
//   "file" : GitHub 릴리스의 실행 파일. tag(태그 앞부분)와 file(파일 이름)로 찾습니다.
//            방문자의 브라우저가 GitHub에서 최신 릴리스를 읽어 버전, 용량, 다운로드 주소를 자동으로 바꿉니다.
//            history는 GitHub에 접속하지 못할 때 보이는 내용이자, 두 언어로 정리한 버전 기록입니다.
// android.version: Google Play에 새 버전이 공개되면 version과 size(일반 스마트폰 기준 예상 용량)를 고칩니다.
// android.tag: 이 값이 있으면 버전을 GitHub 릴리스 태그에서 자동으로 읽습니다(파일이 없는 릴리스).
export const APPS = [
  {
    id: "altosmemo",
    name: "altosMEMO",
    icon: "icons/altosmemo.svg?v=gradient1",
    tagline: ["PC와 휴대폰에서 동기화되는 메모 앱", "Notes that sync between your PC and phone"],
    summary: ["메모 제목으로 관련 메모가 자동 연결되며, PC에서는 바탕 화면에 스티키 메모로 고정할 수 있습니다.",
              "Related notes link to each other by title, and on a PC you can pin any note to your desktop as a sticky note."],
    windows: {
      kind: "store", version: "1.0.0", url: MS_STORE + "9NKQLM8GFXBJ",
      needs: ["Windows 10(버전 2004 이상), Windows 11", "Windows 10 (version 2004 or later), Windows 11"],
      note: ["설치와 업데이트는 Microsoft Store가 처리합니다.", "Microsoft Store handles installation and updates."],
    },
    android: {
      version: "0.4.3", size: "7.45", url: GOOGLE_PLAY + "com.leealto.altosmemo", qr: "qr/altosmemo-play.svg",
      needs: ["Android 7.0 이상", "Android 7.0 or later"],
      note: ["PC와 동일한 계정으로 로그인하면 메모가 동기화됩니다.", "Sign in with the same account as on your PC to sync your notes."],
    },
    features: {
      both: [
        [["실시간 동기화", "Live sync"], ["Google 계정 또는 이메일로 로그인하면 PC와 휴대폰의 메모가 즉시 동기화됩니다. 인터넷 연결이 없을 때 작성한 메모는 연결 후 자동으로 반영됩니다.", "Sign in with Google or email and your notes sync right away. Notes written offline upload once you reconnect."]],
        [["메모 자동 연결", "Linked notes"], ["본문에 다른 메모의 제목이 나오면 해당 메모로 바로 이동할 수 있습니다. 별도의 연결 단어도 지정할 수 있습니다.", "When a note mentions another note's title, you can jump straight to it. You can also set your own link words."]],
        [["암호화 잠금", "Locked notes"], ["비밀번호로 잠근 메모의 본문은 기기에서 암호화한 후 저장합니다. 비밀번호가 없으면 개발자도 열람할 수 없습니다.", "The body of a locked note is encrypted on your device before it is saved. Without the password, not even the developer can read it."]],
        [["복원", "Recovery"], ["삭제한 메모는 휴지통에 30일간 보관하며, 메모마다 최근 20개의 이전 버전으로 복원할 수 있습니다.", "Deleted notes stay in the trash for 30 days, and each note can be restored to any of its last 20 versions."]],
      ],
      windows: [
        [["스티키 메모", "Sticky notes"], ["자주 확인하는 메모를 바탕 화면에 작은 창으로 고정합니다.", "Pin the notes you check often to your desktop in small windows."]],
      ],
      android: [
        [["지문 잠금 해제", "Fingerprint unlock"], ["잠긴 메모를 지문이나 화면 잠금으로 열 수 있습니다.", "Open locked notes with your fingerprint or screen lock."]],
      ],
    },
    shots: [
      { file: "altosmemo-pc", ext: "png", wide: true, title: ["Windows: 메모 목록", "Windows: note list"] },
      { file: "altosmemo-phone", ext: "png", title: ["Android: 메모 목록", "Android: note list"] },
      { file: "altosmemo-1", ext: "webp", title: ["Android: 메모 자동 연결", "Android: linked notes"] },
      { file: "altosmemo-7", ext: "webp", title: ["Android: 메모와 앱 잠금", "Android: note and app lock"] },
    ],
    policies: [
      { href: "altosmemo/privacy-policy.html", title: ["altosMEMO 개인정보처리방침", "altosMEMO privacy policy"] },
      { href: "altosmemo/delete-account.html", title: ["계정과 데이터 삭제 안내", "How to delete your account and data"] },
    ],
  },
  {
    id: "altospdf",
    name: "altosPDF",
    icon: "icons/altospdf.svg?v=gradient1",
    tagline: ["PDF 열람·편집 앱", "PDF viewer and editor"],
    summary: ["Windows 버전에서는 본문 수정과 페이지 편집까지 가능하며, Android 버전은 열람 전용입니다.",
              "Edit text and rearrange pages on Windows. The Android version is for reading."],
    windows: {
      kind: "file", tag: "altospdf", file: "altosPDF.exe",
      needs: ["Windows 10·11 (64비트)", "Windows 10 and 11 (64-bit)"],
      note: ["설치 과정이 없습니다. 내려받은 파일을 원하는 폴더에 저장하고 실행하시면 됩니다.", "No installation. Save the file in any folder and run it."],
      old: ["이전 버전을 실행하면 새 버전 업데이트 안내가 표시됩니다. 이전 버전을 계속 사용하시려면 앱 설정에서 업데이트 확인을 해제하십시오.",
            "Older versions will offer to update. To stay on an older version, turn off update checks in the app's settings."],
      history: [
        { v: "1.12.0", date: "2026-12-22", size: 69151632, sha: "a52b76bedc0ca17e6dd08c4e229883eaed43b61076757226f754a75c551fecf5",
          notes: [["문서 분할 기능 추가(페이지 수 또는 범위 지정)", "비정상 종료 후 작업 복구", "글자 수정 시 다른 글자나 색상이 사라지는 문제 해결", "이전 방식으로 암호화된 문서의 병합, 글자 삽입, 형광펜 저장 지원"],
                  ["Split documents by page count or page range", "Recover unsaved work after an unexpected exit", "Fixed other text or colors disappearing when editing text", "Merge, insert text and save highlights in documents with older encryption"]] },
        { v: "1.11.0", date: "2026-12-21", size: 69080359, sha: "0ec38f15e3837c1fb1fc519272c73b564c7e0dc4e3c5d4b568f3eac0ba651b7a",
          notes: [["저장과 병합 시 원본 책갈피(목차) 유지", "Ctrl+S 저장 지원", "암호 문서의 형광펜 저장이 취소되는 문제 해결"],
                  ["Bookmarks are kept when saving and merging", "Save with Ctrl+S", "Fixed highlights not being saved in password-protected documents"]] },
        { v: "1.10.0", date: "2026-12-07", size: 69044331, sha: "281b313d20f644f13f1802de7b1fa3a98a20ee82855aff84d24acb67b3bd6721",
          notes: [["삽입 글자의 색상 8종 지원, 위치 이동과 삭제 개선", "한/영 전환 문제 해결"],
                  ["Eight colors for inserted text, easier moving and deleting", "Fixed switching between Korean and English input"]] },
        { v: "1.9.5", date: "2026-12-01", size: 69040288, sha: "fd0f09a967328d0c15e69035f96587416eb5e6c73c0caf54baf5c70edee02766",
          notes: [["업데이트 확인 주소 변경"], ["Changed the update address"]] },
        { v: "1.9.4", date: "2026-12-01", size: 69040367, sha: "8ef788e540bf9844923d9060e921c5c97b4a30c906f1466ffb3dcd58a790b3bd",
          notes: [["가로·세로 페이지가 혼합된 문서에서 페이지가 잘리는 문제 해결"], ["Fixed pages being cut off in documents that mix portrait and landscape"]] },
        { v: "1.9.3", date: "2026-11-13", size: 69034944, sha: "76ef9df93b96f710011ce56e54a73cbe773379584bbb24ff7c2b712241895337",
          notes: [["앱 아이콘과 로고 변경"], ["New app icon and logo"]] },
        { v: "1.8.0", date: "2026-11-04", size: 68997011, sha: "3453dc7994b6d1088da16caca73e40d1607a6b02fdfd006f6b29414cb8dcdfff",
          notes: [["편집 결과를 문서 보기, 인쇄, 이미지 저장에 동일하게 반영"], ["Edits now appear the same in the viewer, in print and in saved images"]] },
        { v: "1.7.1", date: "2026-10-27", size: 68979815, sha: "e4e24a8d8c5048e1440c1526acab2477998c1b5c1359c111f01d1da2f24d80c9",
          notes: [["탐색기 오른쪽 클릭 메뉴의 중복 항목 제거"], ["Removed duplicate items from the File Explorer right-click menu"]] },
        { v: "1.7.0", date: "2026-10-16", size: 68979997, sha: "07cdf03ee3140f72dd12bd1214fe90b6b7bb305b44a57437890f0a2d828e80a4",
          notes: [["탐색기에서 이미지를 PDF로 변환하는 기능 추가"], ["Convert images to PDF from File Explorer"]] },
        { v: "1.0.0", date: "2026-08-30", size: 68921837, sha: "8940a75a5b29e4be2e6e90e26d13e775f258aef3b1453c89492b896cf7a13b3b",
          notes: [["첫 배포 버전"], ["First release"]] },
      ],
    },
    android: {
      version: "1.2.11", size: "12.8", url: GOOGLE_PLAY + "com.leealto.altospdf", qr: "qr/altospdf-play.svg",
      needs: ["Android 10 이상", "Android 10 or later"],
      note: ["열람 전용입니다. PDF 편집은 Windows 버전에서 가능합니다.", "For reading only. To edit PDFs, use the Windows version."],
    },
    features: {
      windows: [
        [["본문 수정", "Edit text"], ["원본 파일이 없어도 PDF 본문의 글자를 수정하거나 새 글자를 삽입합니다. PDF 제작 방식에 따라 수정이 제한되는 문서도 있습니다.", "Change existing text or insert new text, even without the original file. Some PDFs cannot be edited because of how they were made."]],
        [["페이지 편집", "Arrange pages"], ["페이지의 순서 변경, 회전, 삭제, 추출이 가능하며 여러 문서를 병합하거나 분할합니다.", "Reorder, rotate, delete and extract pages, and merge or split documents."]],
        [["형광펜", "Highlight"], ["중요한 문장을 여러 색상으로 표시합니다.", "Mark important passages in several colors."]],
        [["이미지 변환", "Images to PDF"], ["탐색기에서 이미지를 선택하여 하나의 PDF로 변환합니다.", "Select images in File Explorer and turn them into one PDF."]],
      ],
      android: [
        [["간편한 열람", "Easy reading"], ["확대, 페이지 이동, 전체 화면을 지원하며 비밀번호가 설정된 PDF도 열 수 있습니다.", "Zoom, jump to a page or go full screen. Password-protected PDFs open too."]],
        [["공유와 인쇄", "Share and print"], ["열람 중인 문서를 다른 앱으로 공유하거나 인쇄합니다.", "Share the open document with another app, or print it."]],
      ],
    },
    shots: [
      { file: "altospdf-04-add-text", ext: "png", wide: true, title: ["Windows: 글자 삽입", "Windows: insert text"] },
      { file: "altospdf-02-organize", ext: "png", wide: true, title: ["Windows: 페이지 편집", "Windows: arrange pages"] },
      { file: "altospdf-03-highlight", ext: "png", wide: true, title: ["Windows: 형광펜", "Windows: highlight"] },
      { file: "altospdf-1", ext: "webp", title: ["Android: 문서 열람", "Android: reading"] },
      { file: "altospdf-3", ext: "webp", title: ["Android: 확대", "Android: zoom"] },
      { file: "altospdf-5", ext: "webp", title: ["Android: 페이지 이동", "Android: go to page"] },
    ],
    policies: [
      { href: "altospdf/windows-privacy-policy.html", title: ["altosPDF Windows 개인정보처리방침", "altosPDF for Windows privacy policy"] },
      { href: "altospdf-mobile/privacy-policy.html", title: ["altosPDF Android 개인정보처리방침", "altosPDF for Android privacy policy"] },
    ],
  },
  {
    id: "altossnap",
    name: "altosSNAP",
    icon: "icons/winsnaplayout.svg?v=gradient1",
    tagline: ["창 배치 저장·복원 프로그램", "Save and restore window layouts"],
    summary: ["여러 창의 위치와 크기를 최대 9개까지 저장하고, 단축키로 즉시 복원합니다.",
              "Save up to nine arrangements of your windows and bring any of them back with a shortcut."],
    windows: {
      kind: "file", tag: "winsnaplayout", file: "altosSNAP.exe",
      needs: ["Windows 10·11", "Windows 10 and 11"],
      note: ["설치 과정이 없습니다. 내려받은 파일을 원하는 폴더에 저장하고 실행하시면 됩니다.", "No installation. Save the file in any folder and run it."],
      old: ["altosSNAP은 실행할 때 새 버전을 확인하므로, 이전 버전을 실행해도 최신 버전으로 자동 업데이트될 수 있습니다.",
            "altosSNAP checks for a new version when it starts, so an older version may update itself to the latest one."],
      history: [
        { v: "0.6.0", date: "2026-12-29", size: 321536, sha: "5669698141bd0f4e68bf874c0de04ea0c99ed329006716f9cdb5859952db8754",
          notes: [["자동 배열 편집기 디자인 개선", "트레이 메뉴에 단축키와 저장 상태 표시", "설정 파일 오류 시에도 저장한 배치 보존", "창을 맞바꾸거나 배치를 적용할 때 순서가 어긋나는 문제 해결"],
                  ["Redesigned the auto-arrange editor", "The tray menu now shows shortcuts and which slots are saved", "Saved layouts are kept even if the settings file cannot be read", "Fixed windows ending up in the wrong order after swapping or applying a layout"]] },
        { v: "0.5.0", date: "2026-12-24", size: 315904, sha: "4817738bcfd28418e94b57dd6de11663ccc80ff6bad01f0915c907b55d451389",
          notes: [["같은 앱의 창이 저장 당시보다 적을 때 넓은 자리부터 배치", "창 제목이 변경되어도 저장한 자리 유지", "배치를 불러올 때 창이 모니터 밖으로 이동하는 문제 해결"],
                  ["When fewer windows of an app are open, the largest spots are filled first", "Windows keep their spots even if their titles change", "Fixed windows moving off screen when a layout was restored"]] },
        { v: "0.4.3", date: "2026-12-21", size: 296960, sha: "1b7fdfc751ae89e2c2ad93b1d1afa3d41cd362cf95f8f637c25c5fe3b9ddc154",
          notes: [["업데이트 후 남는 임시 폴더 자동 삭제"], ["Temporary folders left by updates are now removed automatically"]] },
        { v: "0.4.2", date: "2026-12-21", size: 296448, sha: "3030db96e8cd3d0881473eb08e052339dbd64a930e879675bf7cdbd2b93723d0",
          notes: [["트레이 아이콘을 투명 배경으로 변경"], ["The tray icon now has a transparent background"]] },
        { v: "0.4.1", date: "2026-12-19", size: 249856, sha: "e5872bf9d8c365cdb5cd83eb7bc87694ee4e5edbc630c5737935f4c11474b2ea",
          notes: [["편집기 도움말 정리", "업데이트 저장소 변경"], ["Simplified the editor's help text", "Changed the update source"]] },
        { v: "0.4.0", date: "2026-12-19", size: 252928, sha: "6ceac69d10d493a9acfda8bfa39a17877e552e06ded92cb30dadade6a1c9b194",
          notes: [["편집기에 되돌리기와 다시 실행 추가", "동일 간격 배치 버튼 추가", "앱 아이콘 변경"], ["Added undo and redo to the editor", "Added buttons for equal spacing", "New app icon"]] },
        { v: "0.3.0", date: "2026-11-18", size: 194560, sha: "0535d203faa600dde8ac75a63e2812633e349487ac03d90b6c9c12d4fc11a347",
          notes: [["altosSNAP으로 이름 변경, 단일 실행 파일로 배포"], ["Renamed to altosSNAP and released as a single file"]] },
      ],
    },
    features: {
      windows: [
        [["단축키 복원", "Restore with a shortcut"], ["Ctrl+Shift+Alt+숫자로 현재 배치를 저장하고, Ctrl+Alt+숫자로 복원합니다.", "Save the current layout with Ctrl+Shift+Alt+number and restore it with Ctrl+Alt+number."]],
        [["자동 배열 편집기", "Auto-arrange editor"], ["Ctrl+Alt+A로 편집기를 열고, 앱을 원하는 자리에 배치하면 화면이 자동으로 분할됩니다.", "Open the editor with Ctrl+Alt+A and drop apps where you want them. The screen divides itself."]],
        [["다중 모니터", "Multiple monitors"], ["모니터 구성마다 배치를 별도로 저장합니다.", "Layouts are saved separately for each monitor setup."]],
      ],
    },
    shots: [
      { file: "winsnaplayout-1", ext: "webp", wide: true, title: ["창 자동 배열", "Auto-arrange windows"] },
      { file: "winsnaplayout-2", ext: "webp", wide: true, title: ["자동 배열과 수동 조절", "Automatic and manual sizing"] },
      { file: "winsnaplayout-3", ext: "webp", wide: true, title: ["배치 9개 저장", "Nine saved layouts"] },
    ],
    policies: [],
  },
  {
    id: "altostimer",
    name: "altosTimer",
    icon: "icons/altostimer.svg?v=gradient1",
    tagline: ["최대 5단계를 연속 실행하는 타이머", "A timer that runs up to five steps in a row"],
    summary: ["조리, 업무, 운동처럼 순서가 있는 작업을 단계별로 안내합니다. 현재 정식 출시 전 비공개 테스트 중입니다.",
              "Guides you through cooking, work or exercise step by step. It is in closed testing before its public release."],
    android: {
      version: "1.0.1", size: "10.2", tag: "altostimer", url: GOOGLE_PLAY + "com.leealto.altostimer", qr: "qr/altostimer-play.svg",
      // 정식 출시되면 testing 줄을 지우고, 위 summary의 「현재 정식 출시 전…」 문장도 두 언어에서 지웁니다.
      testing: ["비공개 테스트", "Closed test"],
      needs: ["Android 10 이상", "Android 10 or later"],
      note: ["현재 등록된 테스트 참여자만 설치할 수 있습니다. 정식 출시 후에는 누구나 설치할 수 있습니다.", "Only registered testers can install it for now. After the public release, anyone can."],
    },
    features: {
      android: [
        [["5단계 연속 실행", "Five steps in a row"], ["물 끓이기, 면 삶기처럼 이어지는 순서를 한 번만 설정하면 다음 단계로 자동 전환됩니다.", "Set up a sequence once, such as boiling water and then cooking noodles, and it moves on by itself."]],
        [["실행 중 시간 조절", "Adjust while running"], ["진행 중에도 남은 시간을 늘리거나 줄이고, 소리·진동·무음을 전환합니다.", "Add or remove time as it runs, and switch between sound, vibrate and silent."]],
        [["타이머 32개 저장", "32 saved timers"], ["자주 사용하는 타이머를 저장하고 상단에 고정합니다.", "Save the timers you use often and pin them to the top."]],
        [["화면 테마 10종", "Ten themes"], ["휴대폰, 폴더블, 태블릿의 가로·세로 화면을 모두 지원합니다.", "Works in portrait and landscape on phones, foldables and tablets."]],
      ],
    },
    shots: [
      { file: "altostimer-1", ext: "webp", title: ["5단계 연속 실행", "Five steps in a row"] },
      { file: "altostimer-5", ext: "webp", title: ["실행 중 시간 조절", "Adjust while running"] },
      { file: "altostimer-6", ext: "webp", title: ["단계 편집", "Edit your steps"] },
    ],
    policies: [
      { href: "altostimer/privacy-policy.html", title: ["altosTimer 개인정보처리방침", "altosTimer privacy policy"] },
    ],
  },
];

// 배포 원칙 페이지의 개인정보 표
export const PRIVACY = [
  { app: "altosMEMO", data: ["로그인 계정 정보(이메일, Google 로그인 시 이름과 프로필 사진 주소), 작성한 메모와 앱 설정", "Account details (email, plus name and profile photo address with Google sign-in), your notes and app settings"],
    net: ["로그인, 메모 동기화", "Sign-in and note sync"], href: "altosmemo/privacy-policy.html" },
  { app: "altosPDF Windows", data: ["없음", "None"], net: ["새 버전 확인(설정에서 해제 가능)", "Update checks (can be turned off)"], href: "altospdf/windows-privacy-policy.html" },
  { app: "altosPDF Android", data: ["없음", "None"], net: ["인터넷 권한 없음", "No internet permission"], href: "altospdf-mobile/privacy-policy.html" },
  { app: "altosSNAP", data: ["없음", "None"], net: ["새 버전 확인", "Update checks"], href: null },
  { app: "altosTimer", data: ["없음", "None"], net: ["인터넷 권한 없음", "No internet permission"], href: "altostimer/privacy-policy.html" },
];
