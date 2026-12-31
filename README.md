# alto의 Apps

이 곳은 alto가 개발한 앱들을 배포하는 곳입니다.
PC용 [altosMEMO](https://apps.microsoft.com/detail/9NKQLM8GFXBJ)와 [altosPDF](https://apps.microsoft.com/detail/9MXWLNJFTJ81)는 Microsoft Store에서 설치합니다. altosSNAP은 설치 없이 파일을 내려받아 바로 실행하는 방식입니다.


## 다운로드 페이지

- [alto의 앱 다운로드](https://leealto.github.io/releases/) · [English](https://leealto.github.io/releases/en/)

| 주소 | 내용 |
|---|---|
| `/` | 소개, 신뢰 근거, 앱 목록 |
| `/altosmemo/`, `/altospdf/`, `/altossnap/`, `/altostimer/` | 앱별 설치(Windows·Android), 기능, 화면, 버전 기록 |
| `/about/` | 무료 운영 방침, 앱별 개인정보 처리, 배포처, 파일 검증 방법 |
| `/support/` | 이메일, 익명 의견 양식 |

영어 페이지는 같은 구조로 `/en/` 아래에 있습니다. 개인정보처리방침과 계정 삭제 안내(`altosmemo/`, `altospdf/`, `altospdf-mobile/`, `altostimer/`의 다른 HTML)는 스토어에 등록된 주소이므로 옮기거나 지우지 않습니다.

### 고치는 방법

`index.html` 파일들은 직접 고치지 않습니다. 문구와 버전은 `tools/content.mjs`, 페이지 구조는 `tools/build.mjs`에서 고친 뒤 저장소 폴더에서 아래 명령을 실행하면 한국어·영어 페이지 14개가 함께 다시 만들어집니다(Node.js만 필요). `style.css`나 `app.js`를 고친 뒤에도 실행해야 방문자의 브라우저가 새 파일을 받습니다.

```
node tools/build.mjs
```

### 새 버전을 낼 때

- **Windows 파일로 배포하는 앱(altosSNAP)**: GitHub 릴리스(`앱id-vX.Y.Z`)를 올리면 페이지가 버전, 날짜, 용량, SHA-256, 버전 기록을 자동으로 반영합니다. 한국어 변경 내용은 릴리스 설명에서 `- `로 시작하는 줄을 읽습니다. 영어 변경 내용까지 보이려면 `content.mjs`의 `history` 맨 앞에 추가합니다.
- **Microsoft Store로 배포하는 앱(altosMEMO, altosPDF)**: 고칠 것이 없습니다. 방문자의 브라우저가 Store의 공개 상품 정보에서 최신 버전을 읽어 자동으로 바꿉니다. 공식 문서가 없는 주소라 동작이 멈출 수 있으며, 그때는 `windows.version`에 적힌 버전이 보입니다. 다른 내용을 고칠 때 이 값도 함께 맞춥니다. 앱을 파일 배포에서 스토어로 옮길 때는 `windows` 항목을 altosMEMO와 같은 `kind: "store"` 형식으로 바꿉니다.
- **Google Play로 배포하는 앱**: Play에 공개된 뒤 `android.version`과 `size`를 고칩니다. 용량은 Play Console의 앱 크기 보고서(ARMv8, XXXHDPI)의 일반 스마트폰 기준 예상 다운로드 크기입니다.
- **altosTimer**: 새 버전을 낼 때 파일 없이 태그만 올리면 버전이 자동으로 바뀝니다: `gh release create altostimer-vX.Y.Z -R leealto/releases --latest=false --title "altosTimer X.Y.Z" --notes "변경 내용"`. 정식 출시되면 `testing` 줄과 비공개 테스트 안내 문구를 지웁니다.
- **새 앱**: 자동으로 나타나지 않습니다. `content.mjs`의 `APPS`와 `PRIVACY`에 항목을 추가합니다.
- GitHub에서 릴리스를 삭제하면 버전 기록에서도 자동으로 빠집니다.

### 이미지

- 앱 화면은 `shots/ko`, `shots/en`에 같은 이름으로 넣고 `content.mjs`의 `shots`에 등록합니다. 원본(`이름.webp` 또는 `.png`)과 작은 이미지(`이름-s.webp`)가 한 쌍입니다.
- 홈의 앱 목록 이미지는 `thumb-앱id.webp`(640×400)입니다.
