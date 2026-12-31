# Codyssey M1-1 · 나를 소개하는 웹페이지

코디세이 AI/SW 기초의 웹 기초와 프론트엔드 과제입니다. HTML, CSS, JavaScript로 자기소개와 기술 스택을 보여주고, GitHub REST API에서 uphill1의 공개 저장소를 가져옵니다. [GitHub Pages 배포 주소](https://uphill1.github.io/codyssey-M1-1/)

## 실행

VS Code에서 이 폴더를 열고 추천 확장 **Live Server**를 설치합니다. `index.html`을 우클릭해 **Open with Live Server**를 선택하면 저장할 때 브라우저 화면이 갱신됩니다. 빌드나 패키지 설치 없이 실행할 수 있습니다.

클라우드 터미널에서도 프로젝트 폴더에서 정적 서버를 실행할 수 있습니다. Codex Cloud에서는 포트 3000의 HTTP 미리보기로 접속합니다.

```sh
python3 -m http.server 3000 --bind 0.0.0.0
```

## 파일 구성과 시맨틱 HTML

| 경로 | 역할 |
| --- | --- |
| [index.html](index.html) | 페이지의 구조와 콘텐츠를 정의합니다. 예를 들어 문의 폼에서 `label`의 `for`와 입력란의 `id`를 연결합니다. |
| [css/style.css](css/style.css) | 레이아웃, 색, 전환 효과를 정합니다. 폼 입력란에 `aria-invalid="true"`가 붙으면 테두리 색을 바꿉니다. |
| [js/main.js](js/main.js) | 이벤트를 등록하고 상태와 DOM을 갱신합니다. 폼을 검증한 뒤 `aria-invalid`와 해당 입력란의 오류 문구를 설정합니다. |
| `images/` | GitHub의 공개 프로필 이미지와 생성형 산 능선 사진을 담습니다. |
| `docs/screenshots/` | 제출용 Chrome 화면 캡처를 담습니다. |

- `header`는 페이지 상단을 이루는 로고와 메뉴, 테마 버튼을 묶습니다. [상단 헤더](index.html#L15)
- `nav`는 섹션으로 이동하는 주 메뉴를 묶고, `aria-label`로 하단의 소셜 링크 메뉴와 구별합니다. [주 내비게이션](index.html#L16)
- `main`은 페이지의 핵심 콘텐츠를 담으며, 건너뛰기 링크의 목적지입니다. [본문](index.html#L36)
- `section`은 소개, 기술, 프로젝트, 문의처럼 주제가 바뀌는 단위로 나눴습니다. 각 섹션에는 해당 영역을 설명하는 제목이 있습니다. [프로젝트 섹션](index.html#L81)
- `article`은 저장소 한 개의 이름, 링크, 설명, 언어, 별 개수를 독립적인 카드로 묶습니다. [프로젝트 카드 템플릿](js/main.js#L130)
- `footer`는 사이트를 마무리하는 저작권 문구와 GitHub 링크를 담습니다. [푸터](index.html#L132)

## CSS 변수와 반응형 레이아웃

### CSS 변수를 쓰는 이유

`:root`에 `--page`, `--text`, `--accent` 같은 색상과 글꼴, 간격의 기본값을 정의했습니다. 본문과 헤더가 `var(--page)`를 함께 참조하므로 기본 배경색을 수정할 때 정의 한 곳만 바꾸면 됩니다. 기본 버튼과 키보드 포커스 테두리도 같은 `--accent`를 참조해 색을 일관되게 유지할 수 있습니다. 이렇게 공통 값을 모아 두면 유지보수 시 같은 값을 여러 곳에서 찾아 고치는 일을 줄일 수 있습니다. [기본 변수](css/style.css#L1)

다크 모드에서는 루트 요소에 `data-theme="dark"`가 붙고, `[data-theme="dark"]`가 같은 변수 이름에 다크 모드용 값을 지정합니다. 본문, 헤더, 버튼은 기존 `var(...)` 선언을 통해 함께 바뀝니다. 테마별로 색 조합을 한곳에서 검토하고 수정할 수 있어 두 테마를 유지하기 쉽습니다. [다크 모드 변수](css/style.css#L28)

### 모바일 퍼스트를 선택한 이유

좁은 화면에서 제목과 버튼의 순서, 글자 가독성, 폼 입력 공간을 먼저 확보하기 위해 모바일 퍼스트를 선택했습니다. 미디어 쿼리 밖에 한 열로 읽을 수 있는 기본 배치를 두고, 공간이 넓어질 때 `min-width` 조건으로 필요한 규칙을 추가했습니다. [기본 메뉴](css/style.css#L124) · [태블릿 규칙](css/style.css#L325) · [데스크톱 규칙](css/style.css#L339)

| 화면 폭 | 실제 배치 |
| --- | --- |
| 기본 스타일 | 메뉴 목록을 숨기고 햄버거 버튼을 표시합니다. Hero 글과 이미지, 기술 카드, 문의 입력란은 좁은 화면에서 위아래로 배치됩니다. |
| 768px 이상 | 햄버거를 숨기고 가로 메뉴를 표시합니다. Hero는 두 열, Skills는 세 열이 됩니다. Contact의 이름과 이메일은 두 열에 놓이고, 메시지는 두 열 전체를 차지합니다. |
| 1024px 이상 | 헤더 높이와 메뉴 간격, Skills와 Projects 카드의 간격과 내부 여백을 늘립니다. |

헤더의 로고와 메뉴, Hero 버튼, 프로젝트 필터는 한 방향으로 정렬하기 쉬운 **Flexbox**를 사용합니다. 프로젝트 목록은 카드가 여러 행과 열에 놓이도록 **Grid**를 사용합니다. `auto-fit`과 `minmax(min(100%, 17.5rem), 1fr)`가 공간에 맞춰 카드 열 수와 너비를 조절합니다. Skills와 Contact에도 Grid를 적용해 768px부터 열 수를 지정합니다. [헤더 Flexbox](css/style.css#L110) · [프로젝트 Grid](css/style.css#L281)

## DOM 이벤트와 상태

### addEventListener와 onclick

간단한 클릭 하나를 처리할 때 HTML의 `onclick` 속성은 요소를 보면서 연결된 동작을 바로 확인할 수 있습니다. 동작이 늘어나면 HTML에 JavaScript가 섞이고, DOM의 `element.onclick` 속성에 여러 번 대입하면 마지막 핸들러가 이전 핸들러를 덮어씁니다.

`addEventListener`는 요소를 선택하고 이벤트를 등록하는 코드가 필요하지만, 같은 요소의 같은 이벤트에 콜백을 여러 개 등록할 수 있고 옵션도 지정할 수 있습니다. 이 프로젝트는 `querySelector`와 `querySelectorAll`로 요소를 찾고 이벤트 등록을 `js/main.js`에 모아 HTML 구조와 동작을 각 파일에서 확인할 수 있게 했습니다. 예를 들어 메뉴 버튼의 `click`과 문서의 `keydown`을 별도로 등록하고, `scroll` 리스너에는 `{ passive: true }`를 지정합니다. [메뉴 이벤트](js/main.js#L56) · [스크롤 이벤트](js/main.js#L75)

### STATE 객체와 개별 변수

상태(State)는 현재 화면을 결정하는 값입니다. `projects`는 서로 관련된 `status`(요청 상태), `repositories`(저장소 목록), `language`(선택한 언어), `rateLimited`(요청 한도 안내 여부)를 한 객체로 묶습니다. `loadProjects()`는 요청 결과에 맞춰 관련 값을 갱신하고, `renderProjects()`는 그 값을 읽어 화면을 그립니다. 이 구조에서는 어떤 값이 함께 바뀌는지 한곳에서 추적하기 쉽고, 같은 상태에는 같은 카드 또는 메시지가 표시됩니다. [프로젝트 상태 객체](js/main.js#L117) · [프로젝트 렌더링](js/main.js#L160)

`themePreference`처럼 독립적인 값 하나에는 개별 `let` 변수가 간단합니다. 관련 상태도 개별 변수로 둘 수 있지만, 프로젝트처럼 요청 상태와 목록, 필터를 함께 읽고 갱신하는 경우 각 변수를 찾아 관계를 확인해야 합니다. 상태 객체를 한곳에 모아 두면 렌더링에 필요한 값을 구조분해로 꺼내고 처리 흐름을 읽기 쉽습니다. [테마 선택 변수](js/main.js#L28) · [상태 구조분해](js/main.js#L161)

### 이벤트 → 상태 변경 → 화면 업데이트

| 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- |
| 테마 버튼 클릭 | `themePreference`를 전환하고 `localStorage`에 저장합니다. | `renderTheme()`이 루트 `data-theme`, 버튼의 `aria-pressed`, 아이콘을 갱신합니다. |
| 첫 진입 또는 다시 시도 클릭 | `loadProjects()`가 `loading`을 먼저 설정하고 요청 결과에 따라 `success` 또는 `error`로 바꿉니다. | `renderProjects()`가 카드나 상태 메시지를 그립니다. |
| 언어 필터 클릭 | 버튼의 `data-language`를 `projects.language`에 저장합니다. | 선택한 버튼의 `aria-pressed`가 바뀌고, 목록을 다시 그립니다. |
| 폼 입력 또는 제출 | 검증 대상 필드의 오류를 `formErrors`에 기록합니다. | 각 입력란의 오류 문구와 `aria-invalid`를 갱신합니다. |

예를 들어 **JavaScript** 필터를 클릭하면 버튼의 `data-language`가 상태에 저장되고, `renderProjects()`의 `filter()`가 원본 목록에서 JavaScript 저장소만 골라냅니다. 다음으로 `map(repositoryCard)`가 각 저장소의 이름, 설명, 언어, 별 개수를 구조분해해 카드 HTML로 바꿉니다. `join('')`으로 합친 결과를 `projectGrid.innerHTML`에 넣습니다. **전체**를 누르면 `projects.language`가 빈 문자열이 되고 원본 목록을 다시 사용합니다. 필터 버튼은 `forEach()`로 순회하며 선택 상태를 갱신합니다. [필터 클릭 처리](js/main.js#L234) · [카드 렌더링](js/main.js#L160)

## 기능별 동작

### 테마, 메뉴, 스크롤

- 처음 열 때 `readThemePreference()`는 `localStorage`에 저장된 `light` 또는 `dark`를 읽습니다. 값이 없거나 사용할 수 없으면 `prefers-color-scheme`으로 시스템 테마를 따르고, 시스템 다크 모드가 꺼져 있으면 라이트 모드를 사용합니다. 직접 고른 테마는 새로고침 후에도 복원됩니다. [테마 초기값과 전환](js/main.js#L19)
- 모바일 햄버거 버튼은 메뉴의 `active` 클래스와 `aria-expanded`를 함께 갱신합니다. 메뉴 링크나 Esc로 닫을 수 있습니다. 앵커 이동에는 CSS의 `scroll-behavior: smooth`가 적용됩니다. [메뉴 상태](js/main.js#L50) · [부드러운 스크롤](css/style.css#L50)
- 스크롤 위치가 **60px** 이상이면 헤더에 `scrolled` 클래스가 붙어 배경이 바뀝니다. **300px** 이상이면 맨 위로 버튼이 나타나고, 클릭하면 `window.scrollTo({ top: 0 })`으로 돌아갑니다. [스크롤 처리](js/main.js#L70)
- `IntersectionObserver`에는 **`threshold: 0.2`**를 설정했습니다. 관찰 대상이 뷰포트와 겹치면 `reveal-visible` 클래스로 등장 효과를 적용하고 관찰을 해제합니다. 시스템에서 동작 줄이기를 켜면 등장 효과, 타이핑 효과와 부드러운 스크롤을 끕니다. [등장 효과](js/main.js#L82) · [동작 줄이기](css/style.css#L349)

### GitHub API 상태

`loadProjects()`는 `loading`을 그리고, `await fetch()`와 `await response.json()`으로 GitHub 데이터를 받습니다. 성공 응답은 저장소 목록에 저장하고, HTTP 오류나 네트워크 예외는 `catch`에서 목록을 비운 뒤 `error`로 전환합니다. 마지막에 렌더링 함수를 호출해 처리 결과를 화면에 반영합니다. [비동기 요청과 오류 처리](js/main.js#L189)

| 상태 | 화면 |
| --- | --- |
| 로딩 | 카드 영역을 비우고 **프로젝트를 불러오는 중…**을 표시합니다. |
| 성공 | 받은 저장소를 이름, 설명, 언어, 별 개수가 담긴 카드로 표시합니다. |
| 빈 상태 | 요청에 성공했지만 표시할 저장소가 없으면 **표시할 프로젝트가 없습니다.**를 표시합니다. |
| 오류 | **프로젝트를 불러올 수 없습니다.**와 **다시 시도** 버튼을 표시합니다. 인증 없는 요청에서 403·429를 받으면 요청 한도 안내를 함께 표시합니다. |
| 재시도 | **다시 시도** 버튼이 `loadProjects()`를 호출해 다시 로딩 상태로 돌아갑니다. |

### 문의 폼 검증

- **`blur`**에서 내용이 있거나 이미 검증한 필드를 검사합니다. 예를 들어 잘못된 이메일을 입력하고 다른 칸으로 이동하면 이메일 아래에 오류가 나타납니다.
- **`input`**에서는 이미 검증한 필드만 다시 검사합니다. 해당 이메일을 올바른 형식으로 고치면 입력하면서 오류가 사라집니다.
- **`submit`**에서는 `preventDefault()`로 브라우저의 기본 제출을 막고 이름, 이메일, 메시지를 전부 검사합니다. 필수값이 비었거나 이메일 형식이 맞지 않으면 첫 오류 필드로 초점을 옮깁니다. 모두 유효하면 입력을 초기화하고 확인 메시지를 표시합니다. 문의 폼은 입력 검증 연습용이며, 입력 내용은 저장하거나 전송하지 않습니다. [필드 검증과 이벤트](js/main.js#L254)

## GitHub Pages

저장소의 **Settings → Pages → Deploy from a branch**에서 **main / (root)**를 배포 소스로 사용합니다. 사이트가 저장소 이름이 포함된 하위 경로에 배포되므로 스타일, 스크립트, 이미지에 상대 경로를 사용했습니다.

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 포트폴리오](docs/screenshots/desktop.png) | ![모바일 포트폴리오](docs/screenshots/mobile.png) | ![다크 모드 포트폴리오](docs/screenshots/dark.png) |
