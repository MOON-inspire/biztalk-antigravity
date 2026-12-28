"""업무 말투 변환기 (BizTalk) FastAPI 메인 애플리케이션."""

from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles

from routers import convert

FRONTEND_DIR = Path(__file__).resolve().parent.parent / "frontend"

app = FastAPI(
    title="업무 말투 변환기 (BizTalk) API",
    description="수신 대상에 맞는 비즈니스 말투 변환 서비스 API",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(convert.router, prefix="/api")

# 프론트엔드 정적 리소스(css, js) 서빙
for subdir in ("css", "js"):
    subdir_path = FRONTEND_DIR / subdir
    if subdir_path.exists():
        app.mount(f"/{subdir}", StaticFiles(directory=subdir_path), name=subdir)


@app.get("/health", tags=["Health"])
def health_check() -> dict[str, str]:
    """서버 상태 확인 엔드포인트."""
    return {"status": "ok"}


@app.get("/", include_in_schema=False)
def serve_index():
    """프론트엔드 메인 페이지(index.html)를 서빙한다."""
    index_path = FRONTEND_DIR / "index.html"
    if index_path.exists():
        return FileResponse(index_path)
    return JSONResponse(
        content={"message": "BizTalk API is running. Frontend not yet implemented."}
    )
