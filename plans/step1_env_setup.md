# STEP 1. 환경 준비 계획 (Plan)

> **기준 문서**: `PRD_업무말투변환기.md` §8 STEP 1  
> **상태**: 완료 (`[x]`)

---

## 1. 작업 목표
업무 말투 변환기(BizTalk) 백엔드 및 프론트엔드 개발을 위한 프로젝트 디렉토리 구조, Git 제외 설정, 최신 Python 패키지 의존성 목록 및 격리된 가상환경(`.venv`)을 준비한다.

## 2. 세부 실행 항목
1. **GitHub 레포지토리 및 Python 환경 확인**
   - `origin` 원격 저장소 연결 상태 및 Python 3.11+ 버전 확인 (`Python 3.12.10`)
2. **디렉토리 구조 생성**
   - `backend/` (`routers/`, `services/`, `prompts/`, `models/` 및 `__init__.py`)
   - `frontend/` (`css/`, `js/`)
3. **`.gitignore` 작성 및 유지**
   - `.env`, `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 포함
4. **`.env` 파일 확인**
   - 기존 `.env` 파일 존재 확인 (내용 열람·출력·커밋 금지)
5. **`backend/requirements.txt` 작성**
   - 최신 버전 조사 후 명시:
     - `fastapi==0.169.1`
     - `uvicorn==0.58.0`
     - `langchain==1.7.1`
     - `langchain-upstage==0.7.7`
     - `python-dotenv==1.2.5`
     - `pydantic==2.14.4`
6. **가상환경(`.venv`) 생성 및 패키지 설치**
   - `python -m venv .venv` 실행
   - `.venv` 환경에 `backend/requirements.txt` 패키지 설치 및 임포트 검증

## 3. 검증 기준
- `.venv`, `backend/`, `frontend/` 디렉토리 및 설정 파일 존재 확인
- `.venv` 내 주요 라이브러리(`fastapi`, `uvicorn`, `langchain`, `langchain_upstage`, `dotenv`, `pydantic`) 정상 임포트 확인
- `PRD_업무말투변환기.md` 체크리스트 및 `AGENTS.md` 문서 최신화
