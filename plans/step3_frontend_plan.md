# STEP 3. 프론트엔드 구현 계획 (Plan)

> **기준 문서**: `PRD_업무말투변환기.md` §2, §4, §8 STEP 3 & `AGENTS.md` §4-2  
> **상태**: 완료 (`[x]`)

---

## 1. 작업 목표
Vanilla HTML5 / CSS3 / JavaScript(ES6+)를 사용하여 사용자가 원문을 입력하고 수신 대상(4종)을 선택해 말투 변환 결과를 확인·복사할 수 있는 프론트엔드 화면을 구현한다.

---

## 2. 구현 대상 파일 및 상세 설계

1. **`frontend/index.html`**
   - 시맨틱 HTML5 구조 (한국어 `lang="ko"`)
   - 필수 UI 요소:
     - 서비스 헤더 (`업무 말투 변환기 — BizTalk`)
     - 수신 대상 선택 버튼 4종 (`상사 / 임원`, `타팀 동료`, `고객 / 외부`, `팀 내 동료`) — `data-target` (`boss`, `colleague`, `client`, `team`), 단일 선택(`active` 클래스 토글)
     - 원문 입력창 (`<textarea id="inputText">`)
     - `[변환하기]` 버튼 (`#convertBtn`) 및 로딩 상태 표시 (`#loadingIndicator`)
     - 변환 결과 출력창 (`<textarea id="outputText" readonly>`)
     - `[복사하기]` 버튼 (`#copyBtn`) 및 복사 완료 피드백 메시지

2. **`frontend/css/style.css`**
   - `.agents/skills/frontend-design/SKILL.md` 원칙 참고: 불필요한 장식이나 과도한 효과를 배제하고 가독성·명확한 시각적 계층·키보드 포커스(`focus-visible`)·모바일 반응형 지원
   - 수신 대상 버튼 선택(`active`) 상태의 명확한 시각적 구분
   - 로딩 상태 및 복사 완료 피드백 스타일

3. **`frontend/js/app.js`**
   - 수신 대상 버튼 클릭 이벤트: 4개 버튼 중 하나만 `active` 상태가 되도록 단일 선택 토글
   - `[변환하기]` 클릭 이벤트 (`convertTone`):
     - 입력값 및 수신 대상 선택 여부 검증
     - 로딩 상태 활성화(버튼 비활성화 및 로딩 표시)
     - `POST /api/convert` 호출 (`FastAPI` 서빙 시 동일 오리진 `""`, 그 외 로컬 테스트 시 `http://localhost:8000` 사용)
     - 성공 시 `#outputText`에 `converted_text` 출력, 오류 시 사용자 안내
   - `[복사하기]` 클릭 이벤트: `navigator.clipboard.writeText`로 결과 복사 및 완료 상태 피드백

---

## 3. 제외 범위 (Scope Lock)
- 로그인/회원 기능, 변환 이력 저장, 과도한 디자인 고도화 등 PRD §4 제외 항목은 구현하지 않습니다.

## 4. 검증 계획
1. FastAPI 서버(`uvicorn main:app --port 8000`) 기동 후 `http://127.0.0.1:8000/` 접속 확인 (`200 OK`)
2. Playwright MCP 또는 브라우저 자동화로 UI 요소 렌더링, 수신 대상 선택, `[변환하기]` API 호출 → 결과 출력, `[복사하기]` 동작 확인
3. 완료 후 `PRD_업무말투변환기.md`의 프론트엔드 완료 체크리스트(6개 항목) 및 `STEP 3` 체크(`[x]`), `plans/step3_frontend_plan.md` 상태 최신화
