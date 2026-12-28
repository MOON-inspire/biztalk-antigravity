# STEP 2. 백엔드 구현 계획 (Plan)

> **기준 문서**: `PRD_업무말투변환기.md` §2, §5, §7, §8 STEP 2  
> **상태**: 완료 (`[x]`)

---

## 1. 사전 조사 결과 (`context7` 확인)
- **Upstage 모델명**: Upstage 공식 문서 기준 실제 모델 ID는 **`solar-pro4`** (소문자)
- **LangChain 연동**: `langchain_upstage.ChatUpstage(model="solar-pro4")` + `langchain_core.messages.SystemMessage`, `HumanMessage` 사용 (`UPSTAGE_API_KEY`는 `python-dotenv`의 `load_dotenv()`로 로드)
- **FastAPI**: `APIRouter`, `CORSMiddleware`, `StaticFiles`, `FileResponse`로 API 및 정적 페이지(`index.html`) 서빙 구성

---

## 2. 구현 대상 파일 및 순서

1. **`backend/models/schemas.py`**
   - `TargetAudience`: `Literal["boss", "colleague", "client", "team"]`
   - `ConvertRequest(BaseModel)`: `text` (`min_length=1`, 공백만 입력 방지 검증 포함), `target_audience` (`TargetAudience`)
   - `ConvertResponse(BaseModel)`: `converted_text: str`, `target_audience: TargetAudience`, `original_text: str`
   - 유효성 검증 실패 시 FastAPI 기본 `422 Unprocessable Entity` 응답 반환

2. **`backend/prompts/templates.py`**
   - `PROMPTS: dict[str, str]` 정의 (`boss`, `colleague`, `client`, `team` 4종)
   - 각 수신 대상에 맞는 시스템 프롬프트 작성 (원문 의미 유지 + 변환된 메시지만 출력하도록 명확히 지시)

3. **`backend/services/tone_converter.py`**
   - `load_dotenv()`로 `.env`의 `UPSTAGE_API_KEY` 로드
   - `convert_tone(text: str, target_audience: str) -> str` 구현
   - `ChatUpstage(model="solar-pro4")` 호출 (`SystemMessage` + `HumanMessage`)

4. **`backend/routers/convert.py`**
   - `APIRouter()` 생성
   - `POST /convert` 엔드포인트 구현 (`main.py`에서 `prefix="/api"`로 마운트 → `POST /api/convert`)
   - LLM 호출 실패 시 `HTTPException(status_code=500, detail="LLM API 호출 중 오류가 발생했습니다.")` 반환

5. **`backend/main.py`**
   - `FastAPI(title="업무 말투 변환기 (BizTalk) API")` 앱 생성
   - `CORSMiddleware` 설정 (`allow_origins=["*"]`, `allow_methods=["*"]`, `allow_headers=["*"]`)
   - `convert.router`를 `/api` prefix로 등록
   - `GET /health` 엔드포인트 (`{"status": "ok"}`)
   - 정적 파일 및 `GET /` → `frontend/index.html` 서빙 라우팅 (`frontend/index.html` 파일이 아직 없는 STEP 2 단계에서도 서버 기동이 실패하지 않도록 안전하게 경로 처리)
   - `GET /docs` Swagger UI 기본 제공 확인

---

## 3. 제외 범위 (Scope Lock)
- 로그인/회원 기능, DB/변환 이력 저장, 복잡한 재시도 로직 등 PRD §4 제외 기능은 구현하지 않습니다.

## 4. 검증 계획
1. `.venv` 환경에서 `uvicorn main:app --port 8000` (작업 디렉토리 `backend/`) 실행
2. `GET /health` → `200 OK` (`{"status": "ok"}`) 확인
3. `GET /docs` → `200 OK` Swagger UI 확인
4. `POST /api/convert` 유효성 검증(`422`) 및 실제 변환 요청(`200 OK`, 수신 대상별 응답) 테스트
5. 완료 후 `PRD_업무말투변환기.md`의 완료 체크리스트 및 `STEP 2` 진행 상태 최신화
