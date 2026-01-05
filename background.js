chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("メッセージ受信:", message, "送信元:", sender);

  if (message.action === "allowAndNavigate") {
    console.log("ルールを無効化します...");

    // 一時的にリダイレクトルールを無効化
    chrome.declarativeNetRequest.updateEnabledRulesets({
      disableRulesetIds: ["ruleset_1"]
    }).then(() => {
      console.log("ルール無効化完了。タブID:", sender.tab.id);

      // 現在のタブでUber Eatsに遷移
      chrome.tabs.update(sender.tab.id, {
        url: "https://www.ubereats.com/jp"
      }).then(() => {
        console.log("ページ遷移成功");

        // 1秒後にルールを再度有効化
        setTimeout(() => {
          console.log("ルールを再有効化します...");
          chrome.declarativeNetRequest.updateEnabledRulesets({
            enableRulesetIds: ["ruleset_1"]
          }).then(() => {
            console.log("ルール再有効化完了");
          }).catch(err => {
            console.error("ルール再有効化エラー:", err);
          });
        }, 1000);

        sendResponse({ success: true });
      }).catch(err => {
        console.error("ページ遷移エラー:", err);
        sendResponse({ success: false, error: err.message });
      });
    }).catch(err => {
      console.error("ルール無効化エラー:", err);
      sendResponse({ success: false, error: err.message });
    });

    return true; // 非同期レスポンスを送るために必要
  }
});
