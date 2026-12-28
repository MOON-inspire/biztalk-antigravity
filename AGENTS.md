# AGENTS.md — 업무 말투 변환기 (BizTalk)

이 문서는 Antigravity 에이전트가 `biztalk_antigravity` 프로젝트를 개발·유지보수할 때 따라야 하는 **프로젝트 개요, 아키텍처, 개발 규칙**을 정의합니다.

---

## 1. 프로젝트 개요

- **프로젝트명**: 업무 말투 변환기 (BizTalk)
- **목적**: 사용자가 하고 싶은 말을 편하게 입력하면, 수신 대상에 맞는 적절한 비즈니스 말투로 자동 변환해 주는 웹 서비스
- **프로젝트 성격**: One Day 바이브 코딩(Vibe Coding) 실습 프로젝트 — *"완벽한 서비스"가 아닌 "작동하는 핵심 서비스" 완성*이 목표
- **참고 문서**:
  - [개요서_업무말투변환기.md](./개요서_업무말투변환기.md): 서비스 목적, 사용자 시나리오, 화면 구성 개요
  - [PRD_업무말투변환기.md](./PRD_업무말투변환기.md): 완료 체크리스트, 기술 스택, API 명세, 디렉토리 구조, 구현 순서

---

## 2. 현재 저장소 상태 및 목표 구조

### 현재 존재하는 파일
- `개요서_업무말투변환기.md` — 프로그램 개요서
- `PRD_업무말투변환기.md` — 제품 요구사항 명세서 (PRD)
- `AGENTS.md` — 에이전트 지침 (본 문서)
- `plans/` — 단계별 구현 계획 문서 폴더 (`step1_env_setup.md` 등)
- `.agents/mcp_config.json` — MCP 서버 설정 (`github`, `context7`, `playwright`)
- `.agents/skills/frontend-design/SKILL.md` — 프론트엔드 디자인 가이드 스킬
- `.agents/skills/karpathy-guidelines/SKILL.md` — LLM 코딩 품질 가이드라인 스킬
- `.venv/` — Python 가상환경 (`requirements.txt` 패키지 설치 완료)
- `backend/` — 백엔드 디렉토리 (`routers/`, `services/`, `prompts/`, `models/`, `requirements.txt`)
- `frontend/` — 프론트엔드 디렉토리 (`css/`, `js/`)
- `.env` — 환경 변수 파일 (API 키 보관, **읽기/출력/커밋 절대 금지**)
- `.gitignore` — Git 제외 목록

### 목표 디렉토리 구조 (`PRD_업무말투변환기.md` 기준)
```text
biztalk_antigravity/
├── .venv/                      # Python 가상환경
├── backend/
│   ├── main.py                 # FastAPI 앱, CORS 및 정적 페이지(index.html) 라우팅
│   ├── routers/
│   │   └── convert.py          # /api/convert 라우터
│   ├── services/
│   │   └── tone_converter.py   # LangChain + Upstage Solar-Pro4 연동
│   ├── prompts/
│   │   └── templates.py        # 수신 대상별 프롬프트 템플릿
│   ├── models/
│   │   └── schemas.py          # Pydantic 요청/응답 스키마
│   └── requirements.txt        # 백엔드 의존성 목록
├── frontend/
│   ├── index.html              # 메인 화면
│   ├── css/
│   │   └── style.css           # 스타일시트
│   └── js/
│       └── app.js              # API 호출, 로딩 상태, 복사 기능 등
├── .env                        # API 키 (Git 제외)
├── .gitignore                  # .env, .venv/, __pycache__/ 등 포함
├── AGENTS.md                   # 에이전트 지침 (본 문서)
├── PRD_업무말투변환기.md
└── 개요서_업무말투변환기.md
```

---

## 3. 기술 스택 및 핵심 명세

| 영역 | 기술 | 비고 |
|---|---|---|
| **Frontend** | HTML5 / CSS3 / Vanilla JS (ES6+) | 프레임워크 미사용 |
| **Backend** | Python 3.11+ / FastAPI / Uvicorn | 가상환경(`.venv`) 사용 |
| **AI / LLM** | `langchain`, `langchain-upstage`, Upstage `Solar-Pro4` | `python-dotenv`로 `UPSTAGE_API_KEY` 로드 |
| **배포** | GitHub + Vercel | 프론트엔드 및 백엔드 배포 |

### API 및 기능 명세
- **수신 대상 (`target_audience`) 4종**:
  - `boss` (상사/임원): 격식 있고 공손한 경어체
  - `colleague` (타팀 동료): 정중하고 협조적인 업무 어조
  - `client` (고객/외부): 친절하고 신뢰감을 주는 서비스 어조
  - `team` (팀 내 동료): 간결하고 실무적인 어조
- **엔드포인트**:
  - `POST /api/convert`: `{ "text": str, "target_audience": str }` → `{ "converted_text": str, "target_audience": str, "original_text": str }` (유효성 검증 422, LLM 오류 500 처리)
  - `GET /health`: `{ "status": "ok" }`
  - `GET /docs`: FastAPI 기본 Swagger UI 제공
  - 정적 페이지 라우팅: `index.html` 서빙 지원

---

## 4. 실행 및 테스트 (Running & Testing)

### 4.1. 환경 설정
```bash
# uv를 사용한 가상환경 생성 및 의존성 설치
uv venv .venv
source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r backend/requirements.txt
```

### 4.2. 백엔드 실행
```bash
cd backend
uvicorn main:app --reload --port 8000
```

### 4.3. 프론트엔드 확인
- `frontend/index.html`은 `http://localhost:8000` 으로 확인합니다.

---

## 5. Antigravity 필수 준수 규칙

### 5-1. 바이브 코딩 3원칙 (`PRD_업무말투변환기.md` 기반)
1. **완료 기준 우선 (Scope Lock)**:
   - PRD의 체크리스트 항목 구현에만 집중합니다.
   - **명시적으로 제외된 기능은 절대 임의로 추가하지 않습니다**: 로그인/회원 기능, 변환 이력 저장(DB), 과도한 디자인 고도화, 복잡한 에러 재시도 로직 등.
2. **조사 먼저, 구현 나중**:
   - Upstage Solar-Pro4, `langchain-upstage`, `fastapi` 등 외부 API·라이브러리 연동 코드를 작성하기 전에 **최신 문서와 사용법을 먼저 확인**합니다.
   - `.agents/mcp_config.json`에 등록된 `context7` MCP 등을 활용해 최신 패키지 버전과 API 시그니처를 검증한 뒤 구현합니다.
3. **버그는 원인 분석 먼저, 수정 나중**:
   - 에러가 발생하면 즉시 코드를 덮어쓰지 말고, 발생 원인을 먼저 분석·설명한 뒤 최소 범위로 수정합니다.

### 5-2. 코딩 및 설계 원칙 (`.agents/skills/` 연계)
- **단순성 우선 (`karpathy-guidelines`)**:
  - 요청받지 않은 추상화, 불필요한 설정 옵션, 과도한 방어 로직을 작성하지 않습니다.
  - 기존 파일 수정 시 요청된 부분만 외과적으로(Surgical) 수정하며, 관련 없는 코드나 문서를 임의로 리팩토링하지 않습니다.
  - 가정이나 모호한 점이 있으면 추측하지 말고 사용자에게 확인합니다.
- **프론트엔드 UI (`frontend-design`)**:
  - Vanilla HTML/CSS/JS 구조를 유지하되, UI 개선 요청 시 `.agents/skills/frontend-design/SKILL.md`의 원칙을 참고해 깔끔하고 사용성 높은 화면을 구성합니다.
  - 필수 UI 요소: 원문 입력창, 수신 대상 선택 버튼 4종(단일 선택), `[변환하기]` 버튼, 로딩 상태 표시, 결과 출력창, `[복사하기]` 버튼.

### 5-3. 보안 및 환경 관리
- **민감 정보 보호**: `.env` 파일의 내용(예: `UPSTAGE_API_KEY`, `GITHUB_API_KEY`, `CONTEXT7_API_KEY` 등)을 절대 읽어서 출력하거나 커밋하지 않습니다.
- **`.gitignore` 유지**: `.env`, `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 등이 Git 추적에서 제외되도록 유지합니다.
- **의존성 관리**: `backend/requirements.txt`에 패키지와 최신 버전을 명시하고, `.venv` 가상환경에 설치해 격리합니다.

### 5-4. 작업 흐름 및 검증
- **언어**: 모든 응답, 계획, 설명은 **한국어**로 간결하고 명확하게 작성합니다.
- **계획 → 실행 → 검증**:
  - 다중 파일 생성·수정 작업 전에는 구현 범위와 순서를 먼저 공유합니다.
  - 구현 후에는 가능한 범위에서 로컬 서버 실행(`uvicorn main:app --reload`), `/health` 및 `/api/convert` 응답 확인, 프론트엔드 동작 테스트(필요 시 `playwright` MCP 활용)로 검증하고 결과를 보고합니다.

## 6. 보안 및 금지 사항 (Security & Restrictions)

- **API 키 보호**: `.env` 파일에 저장된 `UPSTAGE_API_KEY` 등이 코드에 노출되거나 커밋되지 않도록 주의합니다.
- **Git 조작**: `~/.gemini/AGENTS.md`에 명시된 Git 관련 금지 작업(강제 푸시, 히스토리 파괴 등)을 절대 수행하지 않습니다.
- **응답 언어**: 모든 설명과 주석은 **한국어**로 작성합니다.
---

### 7. @PRD_업무말투변환기.md 문서와 AGENTS.md 문서 항상 최신화 하기
* 모든 변경사항이 발생하면 (예를 들어 기능이나 요구사항이 변경 되거나, 화면명세가 변경되거나, Source Code가 변경 되거나 라이브러리 버전이 변경되면) 관련된 markdown 문서들도 반드시 업데이트 합니다. 
* 구현이 완료된 사항들은 `@PRD_업무말투변환기.md\2. 완료 체크리스트`에 모두 체크표시를 해서 완료 되었음을 반드시 표시하세요.
* `@PRD_업무말투변환기.md\8. 단계별 구현 순서` 에서도 단계별로 구현이 완료되면 체크표시를 해서 완료 되었음을 반드시 표시하세요.

## 8. Plan 수립한 결과를 @plans/ 폴더에 md 형식으로 저장하세요.
  * 단계별 구현을 요청하면 먼저 단계별 plan markdown 문서를 @plans/ 폴더 아래에 작성하세요
  * plan을 먼저 작성하고 반드시 확인을 받으세요. 