# Codyssey M1-1 · 나를 소개하는 웹페이지

코디세이 AI/SW 기초의 웹 기초와 프론트엔드 과제입니다. HTML, CSS, JavaScript로 자기소개와 기술 스택을 보여주고, GitHub API에서 uphill1의 공개 저장소를 가져옵니다.

HTML5, CSS3, JavaScript(ES6+)와 GitHub REST API를 사용했습니다. [GitHub Pages 배포 예정 주소](https://uphill1.github.io/codyssey-M1-1/)

## 실행

VS Code에서 이 폴더를 열고 추천 확장 **Live Server**를 설치합니다. `index.html`을 우클릭해 **Open with Live Server**를 선택하면 저장할 때 브라우저 화면이 갱신됩니다. 이 프로젝트에는 빌드나 패키지 설치가 필요 없습니다.

클라우드 터미널에서는 프로젝트 폴더에서 다음 명령으로 정적 서버를 실행할 수 있습니다. Codex Cloud에서는 실행한 포트의 HTTP 미리보기로 접속합니다.

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

## 파일 구성

| 경로 | 역할 |
| --- | --- |
| `index.html` | 시맨틱 페이지 구조, 앵커, 폼 레이블 |
| `css/style.css` | 모바일 퍼스트 레이아웃, 테마 변수, 전환 및 스크롤 애니메이션 |
| `js/main.js` | DOM 이벤트, 테마 상태, GitHub API 상태, 폼 검증 |
| `images/` | GitHub의 공개 프로필 이미지와 생성형 산 능선 사진 |
| `docs/screenshots/` | 제출용 Chrome 화면 캡처 |

## 이벤트에서 화면까지

| 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- |
| 다크 모드 버튼 클릭 | `themePreference`를 바꾸고 `localStorage`에 저장 | 루트의 `data-theme`과 버튼의 `aria-pressed` 갱신 |
| GitHub API 요청 또는 재시도 | `projects.status`가 로딩에서 성공 또는 실패로 전환 | `renderProjects()`가 카드, 빈 상태, 오류 메시지 및 재시도 버튼을 표시 |
| 언어 필터 클릭 | `projects.language` 갱신 | `filter()`가 저장소를 고르고 `map()`이 카드 HTML을 생성 |
| 폼 입력 또는 제출 | 필드별 `formErrors` 갱신 | 입력란 옆 오류 문구와 `aria-invalid` 갱신 |

`header`, `nav`, `main`, `section`, `article`, `footer`로 각 영역의 역할을 드러냈습니다. 메뉴와 버튼처럼 한 방향으로 배치하는 요소에는 **Flexbox**를, 여러 행과 열로 늘어나는 프로젝트 카드에는 **Grid**의 `auto-fit`과 `minmax()`를 사용했습니다.

`querySelector`와 `querySelectorAll`로 찾은 요소에 `addEventListener`로 이벤트를 연결했습니다. 구조분해로 GitHub 응답의 카드에 필요한 값을 꺼내고, 화살표 함수로 배열 순회와 이벤트 콜백을 작성했습니다. `fetch`를 `await`하면서 로딩 상태를 표시하고, HTTP 오류나 네트워크 예외는 `catch`에서 오류 상태로 처리합니다. GitHub API는 인증 없이 호출하며, 요청 한도에 따른 403 또는 429 응답에는 재시도 안내가 표시됩니다.

## 동작 기준

- **60px** 이상 스크롤하면 헤더 배경이 바뀝니다.
- **300px** 이상 스크롤하면 맨 위로 버튼이 나타납니다.
- 스크롤 등장 효과는 `IntersectionObserver`의 `threshold: 0.2`를 사용합니다. 시스템에서 동작 줄이기를 켜면 등장 효과, 타이핑 효과와 부드러운 스크롤을 끕니다.
- **768px**부터 가로 내비게이션을 표시하고, **1024px**부터 데스크톱 여백을 적용합니다.
- 테마를 직접 선택하기 전에는 `prefers-color-scheme`을 따릅니다.
- 문의 폼은 이름, 이메일, 메시지를 확인하고 유효한 입력에 성공 메시지를 표시합니다. 제출한 내용은 저장하거나 전송하지 않습니다.

## GitHub Pages

GitHub 저장소의 **Settings → Pages**에서 **Deploy from a branch**를 선택하고, 소스를 **main / (root)**로 설정하면 `index.html`이 배포됩니다. 프로젝트 사이트의 하위 경로에서도 작동하도록 스타일, 스크립트, 이미지에 상대 경로를 사용했습니다.

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 포트폴리오](docs/screenshots/desktop.png) | ![모바일 포트폴리오](docs/screenshots/mobile.png) | ![다크 모드 포트폴리오](docs/screenshots/dark.png) |
