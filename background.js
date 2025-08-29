const 日期_core = {
  "2023-12-12": "36faf75c",
  "2023-12-14": "755ecd19",
  "2024-02-29": "e958ce79",
  "2024-07-23": "12ea1214",
  "2024-08-13": "8f2238a5",
  "2024-09-24": "e85cb4fd",
  "2024-10-15": "810d59cf"
};

// 默认版本
let 日期 = "2023-12-14";
let core = 日期_core[日期] || "755ecd19";

function setRule() {
  const targetUrl = `https://s1.hdslb.com/bfs/static/player/main/core.${core}.js`;

  chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [1, 2],
    addRules: [
      {
        id: 1,
        priority: 1,
        action: {
          type: "redirect",
          redirect: { url: targetUrl }
        },
        condition: {
          urlFilter: "bfs/static/player/main/core", // 拦截新版 core.xx.js
          resourceTypes: ["script"]
        }
      },
      {
        id: 2,
        priority: 1,
        action: {
          type: "redirect",
          redirect: { url: targetUrl }
        },
        condition: {
          urlFilter: "bfs/seed/jinkela/short/player/js/core.js", // 拦截短视频 core.js
          resourceTypes: ["script"]
        }
      }
    ]
  });
}

// 初始化规则
setRule();
