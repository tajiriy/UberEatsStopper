document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("continueBtn");
  const countdownSpan = document.getElementById("countdown");
  let secondsLeft = 15;

  // カウントダウン処理
  const countdown = setInterval(() => {
    secondsLeft--;
    countdownSpan.textContent = secondsLeft;

    if (secondsLeft <= 0) {
      clearInterval(countdown);
      button.disabled = false;
      button.textContent = "続ける";
    }
  }, 1000);

  // ボタンクリック処理
  button.addEventListener("click", () => {
    console.log("ボタンがクリックされました");
    chrome.runtime.sendMessage({ action: "allowAndNavigate" }, (response) => {
      console.log("メッセージ送信完了:", response);
      if (chrome.runtime.lastError) {
        console.error("エラー:", chrome.runtime.lastError);
      }
    });
  });
});
