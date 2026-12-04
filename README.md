# 디지털케이크샵 홈페이지

GitHub에 파일을 올리고, GitHub Pages로 사이트를 열고, Pages CMS로 글·사진을 고치는 구조예요.
세 가지 모두 무료이고, 필요한 계정은 GitHub 하나예요.

## 폴더 구성

| 경로 | 내용 | 직접 고칠 일 |
| --- | --- | --- |
| `index.html` | 페이지 뼈대 | 거의 없음 |
| `assets/style.css`, `assets/app.js` | 디자인과 화면 동작 | 없음 |
| `data/*.json` | 슬라이드 · 게임 · LOG · 사이트 설정 내용 | CMS가 대신 고쳐요 |
| `uploads/` | 이미지 · 영상 · ZIP | CMS에서 올리면 여기 저장돼요 |
| `.pages.yml` | CMS 관리 화면의 칸 설정 | 없음 |
| `.nojekyll` | GitHub Pages용 빈 파일 | 없음 |

`uploads/` 안의 `*-sample` 느낌 이미지(SAMPLE이라고 적힌 그림)는 배치 확인용 임시 이미지예요. CMS에서 실제 이미지로 바꿔주세요.

## 처음 한 번만: 사이트 열기

### 1. GitHub 계정 만들기
github.com 에서 무료로 가입해요.

### 2. 저장소 만들기
1. 오른쪽 위 `+` → **New repository**
2. Repository name: **`계정이름.github.io`** (예: 계정이 `digitalcakeshop`이면 `digitalcakeshop.github.io`)
   이렇게 하면 사이트 주소가 `https://계정이름.github.io` 로 깔끔해져요.
3. **Public** 선택 → **Create repository**

### 3. 파일 올리기
1. 받은 ZIP 파일의 압축을 풀어요.
2. 저장소 화면의 **uploading an existing file** 링크를 누르고, 압축을 푼 폴더 **안의 모든 파일과 폴더**를 끌어다 놓아요.
3. 아래쪽 **Commit changes**를 눌러요.

**숨김 파일 주의:** `.pages.yml`과 `.nojekyll`은 이름이 점(.)으로 시작해서 컴퓨터에서 안 보일 수 있어요.
- Mac: Finder에서 `Cmd + Shift + .` 을 누르면 보여요.
- Windows: 파일 탐색기 → 보기 → **숨긴 항목** 체크.
- 그래도 안 올라갔다면: 저장소에서 **Add file → Create new file** → 이름에 `.pages.yml` 입력 → 이 폴더의 `.pages.yml` 내용을 그대로 붙여넣고 저장해요. `.nojekyll`도 같은 방법으로 빈 파일을 만들어요.

### 4. GitHub Pages 켜기
1. 저장소 → **Settings** → 왼쪽 **Pages**
2. Source: **Deploy from a branch**, Branch: **main** / **(root)** → **Save**
3. 1~2분 뒤 같은 화면 위쪽에 사이트 주소가 나와요.

### 5. CMS 연결하기
1. **app.pagescms.org** 접속 → **Sign in with GitHub**
2. GitHub App 설치 화면에서 이 저장소를 선택해 설치해요.
3. 저장소를 열면 왼쪽에 **메인 슬라이드 · 게임 · LOG (소식) · 사이트 설정 · 팀 소개** 메뉴가 보여요.

## 평소에: 글 · 사진 고치기

1. app.pagescms.org 에서 저장소를 열어요.
2. 왼쪽 메뉴에서 고칠 곳을 골라 칸을 채워요. 사진 칸은 업로드 버튼으로 올려요.
3. 위쪽 언어 선택에서 English · 日本語 · 简体中文 · 繁體中文을 골라 번역을 넣어요. 비워두면 한국어로 보여요.
4. **Save**를 누르면 1~2분 뒤 사이트에 반영돼요. (안 바뀌면 새로고침)

자주 하는 일:
- **펀딩 시작:** 메인 슬라이드 → 펀딩 슬라이드의 `버튼 링크 주소`에 펀딩 주소, `게시 종료일`에 마감일 입력.
- **스토브 추가:** 게임 → 해당 게임의 `스토브 주소` 입력. 스토어 선택 창에 자동으로 생겨요.
- **PV 추가:** 게임 → `PV · 스크린샷 슬라이드` → 항목 추가 → 종류 `YouTube 영상` → 주소 붙여넣기.
- **소식 올리기:** LOG (소식) → 항목 추가 → 날짜 · 제목 · 본문.
- **잠깐 내리기:** 지우지 말고 `공개`를 끄고 저장해요.

팀원도 Pages CMS의 **Collaborators**에서 이메일로 초대할 수 있어요. 초대받은 사람은 GitHub 계정 없이도 편집할 수 있어요.

## 알아두면 좋은 것

- 영상 파일은 몇 MB 이내의 짧은 반복 영상만 올려요. PV는 YouTube 주소를 쓰는 게 사이트가 빨라요. (GitHub는 파일 하나당 100MB까지)
- 사이트 주소(도메인)를 사면 Settings → Pages → **Custom domain**에서 연결해요.
- 실수로 잘못 저장해도 GitHub에 모든 변경 기록이 남아 있어서 되돌릴 수 있어요.
