# Science Mate — 정식 사이트 v1

첨부 PDF 11개를 기반으로 재설계한 13개 화면의 정적 웹사이트입니다. HTML, CSS, 순수 JavaScript와 SVG만 사용하며 외부 라이브러리, npm, React, 서버 API가 필요하지 않습니다. 본문은 원본 자료의 영어 스타일을 유지하고 핵심 내용을 재구성했습니다. 초상 및 부품 사진은 제공된 PDF에서 추출했습니다(출처 및 이미지 사용권은 공개 배포 전에 확인해야 합니다).

## 실행

1. ZIP을 압축 해제하고 `Science-Mate-Redesign` 폴더를 VS Code에서 Open Folder로 엽니다.
2. `index.html`을 우클릭하고 Open with Live Server를 선택합니다. 또는 일반 브라우저로 index.html을 엽니다. 별도 설치 없이 작동하도록 작성했습니다.
3. 시작 문구 클릭 또는 키보드 일반 키를 누른 다음 분야와 실험을 선택합니다. 뒤로가기와 상단 메뉴도 사용할 수 있습니다.

## 파일 구조와 수정 방법

- `index.html`: 공통 헤더, 푸터 및 메인 컨테이너. CSS와 JS를 순서대로 읽습니다.
- `style.css`: 레이아웃, 색상, 반응형 스타일. `.theme-chemistry`, `.theme-physics`, `.theme-e-circuit`에서 분야별 색상 수정.
- `data.js`: SUBJECTS 및 TOPICS 객체. 제목, 수식, 인물/부품 사진 설명, 슬라이더 범위 및 기본값, 이론 카드. 새 주제는 SUBJECTS의 topics에 ID를 추가하고 TOPICS에 대응 항목을 등록합니다.
- `labs.js`: MODELS 객체. 각 주제의 계산 및 SVG 다이어그램 생성. 입력 객체 v, 반환 객체 {metrics, note, visual}. SI 단위로 환산하여 계산합니다.
- `main.js`: 해시 기반 화면 라우팅, HTML 템플릿, 슬라이더 이벤트, 결과 갱신, 초기화.
- `assets/`: 제공 PDF에서 추출한 인물 및 부품 이미지. 파일명은 `주제ID-번호.jpg` 형식.

## 페이지 주소

`#home`, `#subjects`, `#chemistry`, `#physics`, `#e-circuit`, `#equilibrium`, `#chatelier`, `#faraday`, `#young`, `#hooke`, `#rlc`, `#ohm`, `#kirchhoff`.

## GitHub 반영 (아직 업로드하지 않음)

기존 프로토타입 브랜치는 유지합니다. 우선 별도 테스트 브랜치 및 `site-v1/` 폴더에 이 파일을 배치하는 것을 권장합니다. 기존 로컬 파일과 충돌하지 않도록 새 클론을 사용합니다. PowerShell에서:

```powershell
cd "$HOME\Desktop"
git clone https://github.com/dbswnsgh-c/Science-Mate.git Science-Mate-Release
cd Science-Mate-Release
git fetch origin
git switch -c redesign/site-v1 origin/integration/science-mate
```

통합 브랜치가 존재하는 경우의 예시입니다. ZIP 압축 해제 후 `Science-Mate-Redesign` 폴더를 `Science-Mate-Release` 내부로 복사하고 `site-v1`으로 이름을 바꿉니다. `site-v1/index.html`을 Live Server로 실행하고 검토합니다.

```powershell
git status
git add site-v1/
git diff --cached --stat
git commit -m "feat: add redesigned Science Mate website v1"
git push -u origin redesign/site-v1
```

기존 브랜치와 main은 수정하지 않습니다. PR의 base는 팀이 합의한 기준 브랜치로 지정합니다. 정식 배포 시 site-v1의 내용을 배포 루트로 지정하는 별도 설정이 필요합니다. 기존 Vite 프로토타입의 설정과 혼용하지 마세요.

## 시뮬레이션 검토

| 주제 | 기본 입력 기준 결과 |
| --- | --- |
| Chemical equilibrium | [A]=0.50 M, [B]=1.00 M |
| Le Chatelier | α=19.0% (P=1 bar, Kp=0.15 bar) |
| Faraday | ε=-0.200 V (A=0.010 m²) |
| Young | Δy=3.000 mm |
| Hooke | x=9.8 cm, F=-2.94 N, T=0.628 s |
| Series RLC | Z=41.53 Ω, I=0.120 A, f0=50.3 Hz |
| Ohm | V=10.0 V, P=20.0 W |
| Kirchhoff | I1=0.643 A, I2=-0.071 A |

검증: JS 구문 검사, Chromium에서 코드를 인라인으로 로드한 13개 화면 렌더링, 키보드 시작과 분야/주제 이동, 8개 실험의 첫 슬라이더 변경 및 Reset, 전체 슬라이더 경계값 NaN 검사, 기본값 수치 확인, 390px 가로 넘침 검사 완료. 실행 환경에서 file:// 및 localhost 접근이 차단되어 별도 HTTP 서버 로딩 자체는 검증하지 못했습니다. 실제 Windows Live Server와 배포 환경 테스트가 남아 있습니다.

물리 모형은 이상화된 교육용입니다. 그래프·입자·회로도는 개략적입니다. Hooke의 초상은 제공 자료의 삽화로 표시했으며 역사적 진위를 단정하지 않습니다. 기존 GitHub의 프로토타입 소스는 이 버전으로 덮어쓰지 않았습니다.

## 참여자
-윤준호: 조장(프로젝트 총괄), GitHub repository 관리, 대주제: E-CirCuit 담당, Final(Release 버전) 실제작
-우수한: 대주제: Chemistry 담당, Final(Releasa 버전) 디자인 개선안 제시
-유이판: 대주제: Physics 담당

+각 소주제 담당 인원은 각 분야의 하위 주제 선정, 세부 내용과 큐즈 선정을 맡음

## 프로젝트 개요와 목적
-페이지는 크게 (시작화면)-(대주제 선택화면)-(소주제 선택화면)&(퀴즈)-(세부 내용과 유저 피드벡 UI)로 구성되어있음
-재료 공학, 신소재, 반도체 분야애서 중요하게 다루어지는 대주제 3개를 선정하고 이를 명시적인 UI와 함께 쉽게 설명하는 것을 목표로 둔 일종의 학습 사이트이다.

## GitHub repository
-main branch: prototype
-scincemate-final: release-version

-각 대주제를 구성하는 소주제의 세부 내용과 퀴즈를 구성하는 브랜치를 각각 따로 생성, 관리하였음
-이후 같은 과정을 반복, 디자인을 개선한 최종버전의 브랜치를 새롭게 생성하였음
-이후 final 버전의 브랜치를 병합, 실제 구동가능한 통합 파일로 생성하였다.

*각 조원은 자신이 작업한 파일을 담당 브랜치에 업로드하는 방식으로 활동하였음

## 배운점 및 회고
-윤준호
 프로젝트 진행 중 가장 어려웠던 점은 코드의 오류를 발견하고 수정하는 과정이었다. 특히 이번과 같이 겉면을 구성하는 디자인 파일과 그 디자인을 구현하는데 필요한 html, css 등의 코드를 담은 파일이 모두 알맞는 위치에 존재해야만 하는 경우 잠깐의 실수로 파일의 위치가 달라지거나 그 이름이 바뀌면 코드가 정상적으로 작동하지 않았다. 때로는 압축을 해제한 파일이 예상하지 못한 곳에서 발견되거나 잘못된 저장소에서 작업이 이루어진 경우도 발생했다. 
 그러나 이러한 과정을 통해 프로그램을 구성하는 파일의 상하 관계를 파악하는 데 도움을 받을 수 있었으며 프로그램의 실제 구현을 담당하는 코드를 찬찬히 들여다보며 각 언어의 파일의 이름과 논리 구조, 외부의 사진 등을 활용하는 방법을 배울 수 있었다.   
-우수한
 vscode를 사용하여 웹사이트를 제작하는 과정에서 HTML, CSS, JavaScript 등 다양한 언어와 코드의 역할을 이해할 수 있었다. 프로젝트를 계획하고 웹페이지의 기본적인 구조를 설계하고 CSS를 활용해 디자인과 레이아웃을 구성하면서 코드에 따라 웹사이트의 화면 달라지고 기능이 추가된다는 것을 직접 경험할 수 있었다. 프로젝트를 진행하면서 가장 어려웠던 점은 아직 접해 보지 못한 코드와 함수가 많아 원하는 기능을 직접 구현하는 데 어려움이 있었다는 것이다. 이를 해결하기 위해 생성형 AI를 활용하여 필요한 코드의 작성 방법과 오류 해결 방법을 참고하였다.
-유이판
1. 코드 제출 및 병합 방법에 익숙하지 않음
코드를 작성한 후 Git을 이용하여 코드를 제출하고 병합하는 과정이 익숙하지 않았다. 특히 git add, git commit, git push와 같은 명령어의 사용 방법과 각 명령어의 역할을 이해하는 데 어려움이 있었다. 또한 작성한 코드를 올바른 브랜치에 저장하고 원격 저장소에 업로드하는 과정에서 실수가 발생할 수 있었다.
2. 기존 프로젝트 구조에 익숙하지 않음
처음 프로젝트를 진행할 때 기존 프로젝트의 폴더 구조와 코드 구성 방식에 익숙하지 않았다. 프로젝트에는 이미 내비게이션 페이지, 컴포넌트, 스타일 파일 등이 존재했기 때문에 내가 작성한 코드를 어느 파일이나 폴더에 추가해야 하는지 파악하는 데 어려움이 있었다. 또한 기존 코드와 새로 작성한 코드를 어떻게 연결하고 통합해야 하는지 이해하는 데 시간이 필요했다.
3. 팀원들과의 의사소통이 다소 어려움
팀 프로젝트를 진행하면서 팀원들과 의견을 공유하고 작업 내용을 전달하는 과정에
