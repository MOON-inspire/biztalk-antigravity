const isLocalStatic =
  window.location.protocol === "file:" ||
  ((window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1") &&
    window.location.port !== "8000");

const API_BASE = isLocalStatic ? "http://localhost:8000" : "";

const targetButtons = document.querySelectorAll(".target-btn");
const inputTextEl = document.getElementById("inputText");
const outputTextEl = document.getElementById("outputText");
const convertBtn = document.getElementById("convertBtn");
const copyBtn = document.getElementById("copyBtn");
const loadingIndicator = document.getElementById("loadingIndicator");
const copyFeedback = document.getElementById("copyFeedback");

function setLoading(isLoading) {
  convertBtn.disabled = isLoading;
  loadingIndicator.hidden = !isLoading;
}

function selectTarget(selectedButton) {
  targetButtons.forEach((btn) => {
    const isSelected = btn === selectedButton;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-pressed", String(isSelected));
  });
}

async function convertTone() {
  const text = inputTextEl.value.trim();
  const activeTarget = document.querySelector(".target-btn.active")?.dataset.target;

  if (!text) {
    alert("변환할 원문을 입력해주세요.");
    inputTextEl.focus();
    return;
  }

  if (!activeTarget) {
    alert("받는 사람을 선택해주세요.");
    return;
  }

  setLoading(true);
  copyFeedback.textContent = "";

  try {
    const response = await fetch(`${API_BASE}/api/convert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, target_audience: activeTarget }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    outputTextEl.value = data.converted_text;
  } catch (error) {
    alert("변환 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
  } finally {
    setLoading(false);
  }
}

async function copyResult() {
  const resultText = outputTextEl.value.trim();
  if (!resultText) {
    alert("복사할 변환 결과가 없습니다.");
    return;
  }

  try {
    await navigator.clipboard.writeText(resultText);
    copyFeedback.textContent = "복사되었습니다.";
    setTimeout(() => {
      copyFeedback.textContent = "";
    }, 2000);
  } catch (error) {
    alert("클립보드 복사에 실패했습니다.");
  }
}

targetButtons.forEach((btn) => {
  btn.addEventListener("click", () => selectTarget(btn));
});

convertBtn.addEventListener("click", convertTone);
copyBtn.addEventListener("click", copyResult);
