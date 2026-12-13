/* 摩斯盒子 · 更新清单（JS 包裹版）v1.3.37 · 直下版
 * 下载地址用 v1.3.32 标签路径：v1.3.37 只有 tag、没有 release，/download/v1.3.37/ 实测 404。
 * 为什么不是纯 JSON：SPS 是 IIS 静态页，响应头没有 Access-Control-Allow-Origin，
 * file:// 或跨域页面的 XHR 会被 CORS 静默拦掉；script 标签加载不受此限制。
 * 网页层用 script 加载直接拿到对象，原生端从 MBX_MANIFEST 标记之后截取 JSON 子串解析。
 * 下载地址指向 GitHub Releases 直链，点「去下载」直接由浏览器下载，不经网盘中转。
 * 主源 h9anw/i.html 与备源 main/update.js 必须同版本同字段，发版时两处同改；
 * 主源会被托管方追加广告脚本并改写换行，校验时比对 MBX_MANIFEST 对象，不比整文件字节。
 */
window.MBX_MANIFEST = {
  "schema": 1,
  "generatedAt": "2026-12-06T13:40:00Z",
  "android": {
    "package": "com.morsebox.translator",
    "versionName": "1.3.37",
    "versionCode": 10337,
    "minSupportedVersionCode": 10301,
    "releasedAt": "2026-12-06",
    "sizeBytes": 669093,
    "sha256": "a821830aefafcafa4b8cbb2d9d01b1a8d1c2e65066f7c9cb04c95040e0c5236d",
    "notes": [
      "支持应用内检查更新：启动时自动查一次，设置里也能手动查",
      "修复老设备上启动页浮层、亮度滑块、收起卡片等界面偏差",
      "电脑端显示备份真实路径，外设键盘可直接发报"
    ],
    "downloads": {
      "primary": "https://github.com/yinshuanglin/morsebox-feedback/releases/download/v1.3.32/MorseBox-1.3.37.apk",
      "direct": "https://github.com/yinshuanglin/morsebox-feedback/releases/download/v1.3.32/MorseBox-1.3.37.apk"
    }
  },
  "windows": {
    "versionName": "1.3.37",
    "versionCode": 10337,
    "minSupportedVersionCode": 10301,
    "releasedAt": "2026-12-06",
    "sizeBytes": 1911412,
    "sha256": "fbb0d62d72bf544dca1ab9fa4ca1ee7cea81637a32830902bbbed29cfea53a3a",
    "notes": [
      "显示备份真实路径，可打开文件夹 / 另存为 / 从文件导入",
      "与手机端同一份检查更新逻辑"
    ],
    "downloads": {
      "primary": "https://github.com/yinshuanglin/morsebox-feedback/releases/download/v1.3.32/MorseBox-Windows-1.3.37.exe",
      "mirror": "https://pan.quark.cn/s/20eb7d93b8e8"
    }
  }
};

window.MBX_SIG = "pmTVUm7Euf-ONHc5J5p942sNpsL7nu9GPeeMT7Frm-ebDU9qYWkjtwmfh9Ss5PmGx3RfndC7BKAovuLPiG4IUQ";
window.MBX_KEYID = "mbx-20261213";
