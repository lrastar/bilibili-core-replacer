document.getElementById("applyBtn").addEventListener("click", () => {
  const 日期 = document.getElementById("versionSelect").value;
  chrome.runtime.sendMessage({ type: "apply", 日期 }, (res) => {
    document.getElementById("status").textContent = "已应用版本：" + res.applied;
  });
});

document.getElementById("clearBtn").addEventListener("click", () => {
  chrome.runtime.sendMessage({ type: "clear" }, (res) => {
    document.getElementById("status").textContent = "已清理自定义版本";
  });
});

// 打开 popup 时自动显示当前版本
chrome.storage.local.get("日期", (data) => {
  if (data.日期) {
    document.getElementById("versionSelect").value = data.日期;
    document.getElementById("status").textContent = "当前版本：" + data.日期;
  } else {
    document.getElementById("status").textContent = "当前使用官方版本";
  }
});
