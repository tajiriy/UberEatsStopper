document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector("button");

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
