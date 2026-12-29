# alto의 Apps

이 곳은 alto가 개발한 앱들을 배포하는 곳입니다.
PC용 버전은 설치 없이 다운로드하고 실행하면 바로 실행되는 방식입니다. altosMEMO의 PC 버전은 [Microsoft Store](https://apps.microsoft.com/detail/9NKQLM8GFXBJ)에서 설치합니다.


## 다운로드 페이지

- [alto의 앱 다운로드](https://leealto.github.io/releases/) · [English](https://leealto.github.io/releases/en/)
- 한국어(`index.html`)와 영어(`en/index.html`)는 스타일(`style.css`)과 스크립트(`app.js`)를 함께 씁니다. 앱 소개나 문구를 바꾸면 두 언어를 함께 고칩니다(`app.js`의 문구는 `T("한국어", "English")`).

- 카드 탭과 기기별 대표 이미지(1~3장)는 `app.js`의 `showcases`에서 관리합니다. 숫자는 기존 WebP 번호이며, PNG 파일은 두 언어 폴더에 같은 이름으로 넣고 `captions`에 제목을 등록합니다. `sync`는 실제로 연동되는 앱에만 지정합니다. Windows 다운로드는 GitHub 릴리스의 최신 파일을 사용합니다. 단, `store`가 있는 앱(altosMEMO)은 Microsoft Store로 연결하며, 스토어에 새 판이 공개되면 `store.version`을 갱신합니다.
- 앱 카드의 휴대폰 화면 이미지는 `shots/ko`, `shots/en`에 있습니다(`앱id-번호.webp` 720×1280, 섬네일 `앱id-번호-s.webp` 240×427). 바꾸면 `app.js`의 `shots` 제목도 순서에 맞춥니다. altosSNAP(`winsnaplayout-번호`)은 PC용 가로 이미지(1920×1200, 섬네일 480×300)입니다.
- Windows와 Android를 함께 배포하는 앱은 Google Play 게시 확인 후 `app.js`의 `mobile.version`을 갱신하고 두 언어 HTML의 스크립트 버전도 함께 올립니다. Windows 용량은 릴리스 파일 크기이며 Play 용량은 일반폰 기준 예상 다운로드 크기입니다. 새 버전은 Play Console의 앱 크기 보고서(ARMv8, XXXHDPI)를 확인해 `phoneSizes`에 앱 ID와 버전별로 추가합니다. 등록하지 않은 버전에는 이전 용량이 표시되지 않습니다.
- Windows와 Play 전용 앱의 버전은 릴리스 태그(`앱id-vX.Y.Z`)에서 자동으로 읽습니다. Play로만 배포하는 altosTimer는 새 버전을 낼 때 파일 없이 태그만 올립니다: `gh release create altostimer-vX.Y.Z -R leealto/releases --latest=false --title "altosTimer X.Y.Z" --notes "변경 내용"`
- 앱별 최신판을 내려받고, 로그인 없이 익명으로 요구사항을 보낼 수 있습니다.
