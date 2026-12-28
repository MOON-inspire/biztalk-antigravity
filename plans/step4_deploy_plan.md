# STEP 4. 배포 계획 (Plan)

> **기준 문서**: `PRD_업무말투변환기.md` §2, §8 STEP 4  
> **상태**: 승인 대기 중

---

## 1. 작업 목표
프론트엔드(`frontend/`)와 백엔드(`backend/`)를 GitHub에 반영하고, Vercel에서 단일 도메인으로 함께 동작하도록 배포 설정 및 환경 호환성을 구성한다.

---

## 2. 구현 및 설정 항목

1. **`frontend/js/app.js` 배포 환경 호환성 수정**
   - 현재 `window.location.port === "8000"` 조건만 `""`를 사용하고 있어, Vercel 배포 URL(HTTPS 기본 포트)에서 `http://localhost:8000`을 호출하는 문제를 방지
   - 로컬 정적 파일(`file://` 또는 `localhost`/`127.0.0.1`의 8000 이외 포트)일 때만 `http://localhost:8000`을 사용하고, 그 외(로컬 FastAPI 서빙 및 Vercel 배포 도메인)에서는 `""`(동일 오리진)을 사용하도록 수정

2. **Vercel 배포 설정 파일 추가**
   - **`api/index.py`**: `backend/` 경로를 `sys.path`에 추가하고 `backend/main.py`의 `app`을 export하여 Vercel Python Serverless Function 진입점 제공
   - **`requirements.txt`** (프로젝트 루트): Vercel Python 빌드 시 자동 인식되도록 `backend/requirements.txt`와 동일한 의존성 명시
   - **`vercel.json`** (프로젝트 루트): 모든 요청(`/(.*)`)을 `/api/index.py` FastAPI 앱으로 라우팅(`rewrites`)하여 프론트엔드(`/`, `/css`, `/js`)와 백엔드(`/api/convert`, `/health`, `/docs`)를 함께 서빙

3. **GitHub 푸시 및 Vercel 배포 (사용자 직접 실행 / 확인 필요)**
   - **GitHub 업로드**: 글로벌 보안 지침(§4-1)에 따라 사용자가 직접 `git add .`, `git commit`, `git push origin main` 실행 (`.env`는 `.gitignore`로 제외됨)
   - **Vercel 배포 및 환경 변수 설정**:
     - Vercel 대시보드에서 GitHub 레포지토리(`biztalk-antigravity`) 연결 또는 `vercel` CLI로 배포
     - Vercel Project Settings → **Environment Variables**에 `UPSTAGE_API_KEY` 등록 후 배포

---

## 3. 검증 계획
1. 로컬 FastAPI 서버에서 수정된 `app.js` 및 `api/index.py` 임포트 정상 여부 확인
2. Vercel 배포 완료 후:
   - 배포 URL 접속 및 프론트엔드 화면 렌더링 확인
   - 실제 말투 변환(`POST /api/convert`) 동작 확인
   - `PRD_업무말투변환기.md`의 배포 완료 체크리스트(4개 항목) 및 `STEP 4` 체크(`[x]`) 최신화
