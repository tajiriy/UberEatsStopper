document.addEventListener("DOMContentLoaded", () => {
  const continueBtn = document.getElementById("continueBtn");
  const giveUpBtn = document.getElementById("giveUpBtn");
  const countdownSpan = document.getElementById("countdown");
  let secondsLeft = 30;

  // カウントダウン処理
  const countdown = setInterval(() => {
    secondsLeft--;
    countdownSpan.textContent = secondsLeft;

    if (secondsLeft <= 0) {
      clearInterval(countdown);
      continueBtn.disabled = false;
      continueBtn.innerHTML = "それでも続ける";
    }
  }, 1000);

  // 「やめておく」ボタン
  giveUpBtn.addEventListener("click", () => {
    console.log("賢明な選択です！");
    window.close();
  });

  // 「続ける」ボタン
  continueBtn.addEventListener("click", () => {
    console.log("ボタンがクリックされました");
    chrome.runtime.sendMessage({ action: "allowAndNavigate" }, (response) => {
      console.log("メッセージ送信完了:", response);
      if (chrome.runtime.lastError) {
        console.error("エラー:", chrome.runtime.lastError);
      }
    });
  });
});
