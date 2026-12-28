"""Upstage Solar-Pro4 기반 업무 말투 변환 서비스."""

from pathlib import Path

from dotenv import load_dotenv
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_upstage import ChatUpstage

from prompts.templates import PROMPTS

# 프로젝트 루트의 .env 파일 로드
_ENV_PATH = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(dotenv_path=_ENV_PATH)


def convert_tone(text: str, target_audience: str) -> str:
    """원문 텍스트를 지정된 수신 대상의 비즈니스 말투로 변환한다."""
    system_prompt = PROMPTS.get(target_audience)
    if not system_prompt:
        raise ValueError(f"지원하지 않는 수신 대상입니다: {target_audience}")

    llm = ChatUpstage(model="solar-pro4")
    messages = [
        SystemMessage(content=system_prompt),
        HumanMessage(content=text),
    ]
    response = llm.invoke(messages)
    return str(response.content).strip()
