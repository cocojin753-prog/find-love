# Find Love — 프로젝트 메모리와 새 글 추가 가이드

기록일: 2026-11-03 (Asia/Seoul)

이 문서는 이후 작업에서 이어서 사용할 프로젝트 기록입니다. 대화 서비스의 개인 메모리와는 별개이며, 다음 작업자는 이 파일과 최신 소스를 먼저 읽습니다. 아래 기준 커밋으로 되돌리는 것이 아니라 최신 main의 변경을 보존하며 작업합니다.

## 1. 프로젝트와 배포 위치

- 저장소: https://github.com/cocojin753-prog/find-love
- 공개 사이트: https://cocojin753-prog.github.io/find-love/?lang=ko
- 브랜치: main. 기존 README의 GitHub Pages 설정은 main의 / (root)입니다.
- 정적 HTML / CSS / JavaScript와 로컬 폰트를 사용합니다. 별도 앱 서버나 빌드 도구는 없습니다.
- 이 기록을 추가하기 직전 사이트 코드 기준 커밋: caa50352366d9f3bb5ad4c7075373a6fadb5b5b0.
- 이번 기록 작업은 이 Markdown 파일만 새로 추가하며 기존 사이트 코드·본문·README는 변경하지 않습니다.

목적은 좋은 글의 한국어 번역과 영어 원문을 링크로 공유하고, 같은 저장소에 계속 글을 추가하는 것입니다. 기존 읽기 경험을 유지하며 가로 스와이프가 아닌 세로 스크롤을 사용합니다. 모바일 393px을 주요 확인 폭으로 삼습니다.

## 2. 현재 글과 파일

| 메뉴 | 한국어 메뉴 제목 | 영어 제목 | 파일 |
| --- | --- | --- | --- |
| 01 | 나는 어떻게 사랑을 찾을 수 있을까? | How do I find love? | index.html, en.html |
| 02 | 진실한 나로 관계 맺기 | Genuine Relationships | honesty.html |
| 03 | 올바른 관계를 맺는다는 것 | The Right Relationship | relationship.html |
| 04 | 밖을 보는 자는 꿈을 꾸고 안을 보는 자는 깨어난다. | Who looks outside dreams. Who looks inside awakes. | awaken.html |

- 기존 글의 본문은 이번 확장 과정에서 변경하지 않았습니다. index.html과 영어 진입점 en.html 및 기존 공유 URL을 유지합니다.
- 새 글은 한국어·영어 20개 장으로 구성됩니다. 첫 장은 번호 없는 도입부이고, 다음 장부터 #1–#19를 표시합니다.
- 새 글의 영어 메뉴·GNB 제목·브라우저 탭 제목은 정확히 Genuine Relationships입니다. 이전 작업 제목 Love & honesty로 되돌리지 않습니다.
- 새 글의 한국어 메뉴 제목은 진실한 나로 관계 맺기로 유지합니다. 한국어 본문에서도 GNB 제목은 영어입니다.
- 새 글 링크: [한국어](https://cocojin753-prog.github.io/find-love/honesty.html?lang=ko) / [영어](https://cocojin753-prog.github.io/find-love/honesty.html?lang=en).
- 새 글 하단 출처는 @freedom.from.the.madness 계정 링크이며 라벨은 원문 계정 / Source account입니다. 정확한 게시물 주소가 확인된 것으로 취급하지 않습니다.
- 장별 소제목은 읽기를 위해 붙인 편집 제목입니다. 대화에서 덧붙인 감상·해설은 본문에 넣지 않습니다.

### 확정된 도입부

한국어:

```html
<p>진실을 말하는 대가로 그 관계를 잃게 된다면<br>어떻게 해야할까?</p>
```

영어:

```html
<p>If telling the truth costs me the relationship,<br>what should I do?</p>
```

사용자 요청으로 원래의 소통에 관한 첫 문장과 한국어의 하지만을 제거하고 두 언어의 의미를 맞췄습니다. 지정한 위치의 br을 유지합니다. 현재 한국어 해야할까?의 띄어쓰기도 요청 문구 그대로이며 임의로 다시 교정하지 않습니다.

## 3. 보존할 디자인 규칙

실제 기준은 최신 style.css이며 뒤쪽 오버라이드와 미디어 쿼리까지 확인합니다. 새 글마다 CSS를 복제하지 말고 공통 파일을 사용합니다.

| 항목 | 현재 값 |
| --- | --- |
| 한국어 서체 | Gowun Batang, 로컬 파일, 400 |
| 영어 서체 | EB Garamond, 로컬 파일, 400 |
| 한국어 본문 | 15px / 줄 높이 21px |
| 영어 본문 | 18px / 줄 높이 23px |
| 소제목 | 17px / 줄 높이 1.8, 하단 여백 20px |
| 문단 사이 | p + p 위 여백 12px |
| 본문 색상 | 흰색 alpha 0.7 |
| GNB 제목·언어 링크 | 13px |
| 장 번호 | 영어 서체 15px / 20px, alpha 0.7, 하단 여백 4px |
| 본문 최대 폭 | 기본 640px, 화면 800px 이상 660px |
| 본문 좌우 패딩 | 350px 이하 20px, 351px 이상 40px |
| 장 하단 여백 | 기본 128px, 화면 800px 이상 150px |
| 본문 상단·장 이동 오프셋 | 650px 이하 166px, 651px 이상 198px |
| 상단 페이드 | 기본 solid 98px / clear 150px, 651px 이상 130px / 182px |
| GNB 좌우 패딩 | 기본 30px, 651px 이상 5vw, 350px 이하 20px, 300px 이하 12px |

GNB 제목은 최상단에서 숨기고 scrollY > 8일 때 표시합니다. 본문 상단 오프셋은 CSS의 calc(var(--fade-clear) + 16px)과 JavaScript의 읽기 위치 계산이 대응합니다. 긴 GNB 제목은 좁은 폭에서 말줄임될 수 있습니다.

상단 페이드 reading-veil, 배경 ambience, 레이어 순서, 폰트·줄 간격·넘버링·반응형 패딩을 요청 없이 바꾸지 않습니다. 모션 감소 설정과 인쇄 스타일도 유지합니다.

### 배경 그라데이션

현재 확정 색상은 올리브에서 따뜻한 황갈색으로 이어집니다. 초기 색상 아이디어보다 최신 코드의 팔레트를 우선합니다.

```js
const gradientTiming = 0.75;
const stageChapters = [0,5,10,13,16,18]
  .map(n => Math.round(n * (sections.length - 1) / 18));
const palette = [
 ['#54583c','#575334','#5c542c','#3c4537'],
 ['#4d573f','#505137','#625931','#394638'],
 ['#53583e','#5a5737','#55572f','#3d493b'],
 ['#72603a','#735b30','#78612b','#555035'],
 ['#895b30','#86552a','#846728','#68502e'],
 ['#96602f','#8e5a2a','#8d6c25','#74502b']
];
```

네 CSS 변수 --glow, --sky, --mist, --horizon을 배경과 상단 페이드에 함께 적용합니다. 장 수에 맞춰 전환 지점을 조정하고 기준 거리보다 25% 이른 전환 및 t*t*(3-2*t) 보간을 유지합니다. prefers-reduced-motion에서는 움직이는 색 전환을 끕니다.

## 4. 삼선 메뉴·언어와 오류 수정

- 언어 탭 오른쪽에 삼선 버튼을 둡니다. 버튼 클릭 영역은 44×44px입니다.
- 메뉴 01·02는 글 번호, 본문의 #1·#2는 장 번호입니다.
- 현재 글에는 체크와 aria-current=page를 적용합니다.
- 다른 글로 이동할 때 lang=ko 또는 lang=en을 유지합니다.
- 같은 글에서 언어를 바꿀 때 현재 장과 그 장 안의 상대 위치를 최대한 유지합니다.
- 초기 언어는 유효한 URL lang, en.html의 영어 기본값, 저장된 reading-language, HTML 기본 언어 순서로 선택합니다.
- 바깥 클릭·Escape·헤더 바깥으로 실제 포커스 이동 시 메뉴를 닫습니다. 아래 방향키로 첫 링크에 접근할 수 있습니다.
- pageshow에서 메뉴를 닫고 스크롤 상태를 갱신합니다.

초기 메뉴에는 포인터 클릭 도중 focusout과 queueMicrotask에서 메뉴를 먼저 숨겨 링크 클릭이 취소될 수 있는 오류가 있었습니다. 아래처럼 focusin의 실제 목적지를 확인하도록 수정했습니다.

```js
document.addEventListener('focusin', event => {
  if (!menu.hidden && !header.contains(event.target)) toggleMenu(false);
});
```

focusout에서 메뉴를 먼저 숨기는 코드를 다시 넣지 않습니다. 글 메뉴는 기본 a href 링크 탐색을 유지하고 클릭 전에 숨기거나 preventDefault로 이동을 막지 않습니다. 링크 주소 검사만으로 실제 이동 검증을 대신하지 않습니다.

## 5. 지금까지 반영된 주요 이력

아래 변경은 2026-11-03 한국 시간 기준입니다. 상세 diff는 Git 기록을 확인합니다.

| 커밋 | 내용 |
| --- | --- |
| 0f154fc | 한·영 20장 새 글, 공통 삼선 메뉴, 글 이동 시 언어 유지 |
| f50498b | 메뉴 링크 클릭을 취소하던 조기 focusout 닫기 수정 |
| 3d40902 | 한국어 도입부 단축, 된다면 뒤 줄바꿈 |
| 6588453 | Genuine Relationships 제목, 영어 도입부를 한국어와 일치시킴 |
| f516362 | 영어 메뉴 제목 통일 |
| caa5035 | 제목 변경 과정에서 기존 본문 바로가기 언어 처리 보존 |

전체 본문은 각 HTML에 보존되어 있으므로 이 기록에 다시 복제하지 않습니다. style.css, reading.js, fonts/, .nojekyll도 유지합니다.

### 2026-12-19 · 네 번째 글

- [한국어](https://cocojin753-prog.github.io/find-love/awaken.html?lang=ko) / [영문 번역](https://cocojin753-prog.github.io/find-love/awaken.html?lang=en) · [그림자와 의지 원본 영상](https://www.youtube.com/watch?v=7CNVeEyc9I8)
- 도입 한 문단과 #1–#18로 구성했다. 한국어 231개 문단은 편집본 HTML의 본문과 문단별로 대조했다. 소제목은 본문과 분리했다. 목록과 탭에는 지정된 제목을 쓰고 본문의 ‘깨어납니다’는 그대로 둔다.
- 한국어·영어 문단 수와 순서, 소제목 앵커, 메뉴, 출처 링크, 스크립트 문법을 정적으로 확인했다. 공통 CSS와 기존 글 HTML은 변경하지 않았다.

## 6. 다음 글을 추가하는 절차

### 내용과 페이지

1. 최신 main과 이 문서, reading.js, style.css를 먼저 읽습니다. 이전 대화의 오래된 코드로 덮어쓰지 않습니다.
2. 제공된 원문·한국어 번역을 장별로 대응시키고 누락된 장, 제목, 출처를 확인합니다. 미확인 원문이나 출처 URL을 지어내지 않습니다.
3. honesty.html의 구조를 참고해 루트에 고유한 영문 파일명 <slug>.html을 만듭니다. 기존 페이지를 덮어쓰지 않습니다.
4. title, description, GNB, body의 data-article, 언어 링크, 출처를 새 글에 맞춥니다. 공통 CSS/JS와 폰트, 배경·페이드, #top·#main 구조는 유지합니다.
5. 장마다 data-language=ko / lang=ko와 data-language=en / lang=en 블록을 짝으로 둡니다. chapter-01부터 연속 ID를 사용하며 소제목 앵커도 일치시킵니다. 도입부는 무번호, 두 번째 장부터 #1입니다.

### 글 목록과 출처

- reading.js의 articles 배열에 id, sourceKind, file, ko, en을 추가한다. sourceKind는 post, account, video 중 선택한다. 새 유형은 sourceLabels에도 추가한다.
- 현재 글, 언어, 읽기 위치, 메뉴의 focusin 동작, 그라데이션 색상과 전환 타이밍을 유지한다.

### 검수와 배포

- diff, 한·영 장 수·순서, 연속 번호, 고유 ID, 제목·메뉴·도입부·출처 및 직접 진입 URL을 확인합니다.
- 가능하면 node --check reading.js로 문법을 확인합니다.
- 로컬 확인은 저장소 루트에서 python3 -m http.server 8000으로 시작할 수 있습니다.
- 실제 브라우저에서는 393px 모바일 폭과 데스크톱에서 모든 글의 메뉴 왕복 이동, 한국어·영어 전환, 현재 글 체크, 중간 읽기 위치 보존, GNB 제목, 상단 페이드, 배경 변화를 검사합니다.
- 반응형 변경이 있다면 300 / 350 / 351 / 650 / 651 / 799 / 800px 경계도 확인합니다. 가능하면 터치와 Tab·Enter·Escape도 검사합니다.
- 최신 main을 기반으로 커밋합니다. 충돌 시 다시 읽고 합치며 강제 덮어쓰지 않습니다.
- 해당 커밋의 GitHub Actions pages build and deployment에서 build·deploy가 성공했는지 확인합니다.
- 코드 검토, 배포 성공, 실제 화면·클릭 검증은 구분해서 보고합니다. 수행하지 않은 테스트를 완료했다고 적지 않습니다.
- 이전 탭이나 캐시가 오래된 파일을 보여줄 가능성과 실제 코드 오류를 구분합니다. 단순 새로고침 안내만으로 오류를 해결했다고 단정하지 않습니다.
- 새 글 추가 후 이 문서의 글 목록·변경 이력과 실제 수행한 검증 결과를 갱신합니다.

## 7. 기록의 범위와 다음 요청

이 파일은 저장소에 남는 지속 기록입니다. 개인 메모리의 자동 저장 또는 새 대화에서의 자동 불러오기를 보장하지 않습니다. 다음에는 저장소 링크와 함께 다음과 같이 요청합니다.

> PROJECT_MEMORY.md와 최신 소스를 먼저 읽고, 이 글도 기존 규칙으로 추가해줘.

공개 저장소에는 사이트 관련 결정만 남기며 개인적인 대화·연락처·비밀 정보는 기록하지 않습니다. 앞으로도 기존 디자인을 보존하면서 한·영 글과 메뉴를 계속 추가합니다.
