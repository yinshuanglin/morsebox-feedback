/* 摩斯盒子 · 更新清单（JS 包裹版）
 * 为什么不是纯 JSON：SPS 是 IIS 静态页，实测响应头没有 Access-Control-Allow-Origin，
 * file:// 或跨域页面的 XHR 会被 CORS 静默拦掉；而 script 标签加载不受 CORS 限制。
 * 因此把清单写成一条赋值语句：网页层用 script 加载直接拿到对象，
 * 原生端从 MBX_MANIFEST 标记之后截取 JSON 子串解析。
 * 部署时原样上传，一个文件两端共用，只占一个站点位。
 */
window.MBX_MANIFEST = {
  "schema": 1,
  "generatedAt": "2026-12-06T08:57:00Z",
  "android": {
    "package": "com.morsebox.translator",
    "versionName": "1.3.32",
    "versionCode": 10332,
    "minSupportedVersionCode": 10301,
    "releasedAt": "2026-12-05",
    "sizeBytes": 656805,
    "sha256": "37be7bac49d7a6cf3b10ed5a50f56e574fbec53604ab13b772bf7333162e434c",
    "notes": [
      "修复部分老旧设备上功能与图像显示异常的问题",
      "翻译与摩斯码转换稳定性优化"
    ],
    "downloads": {
      "primary": "https://pan.quark.cn/s/024aaf232a92",
      "direct": "https://github.com/yinshuanglin/morsebox-feedback/releases/download/v1.3.32/MorseBox-1.3.32.apk"
    }
  },
  "windows": {
    "versionName": "1.3.32",
    "versionCode": 10332,
    "minSupportedVersionCode": 10301,
    "releasedAt": "2026-12-05",
    "sizeBytes": 1875744,
    "sha256": "60173596a758c2bd9945eeb382705c44b42000a8d9fdab6728eadb468a23639d",
    "notes": [
      "绿色版免安装，解压即用",
      "字体与触摸板缩放适配"
    ],
    "downloads": {
      "primary": "https://github.com/yinshuanglin/morsebox-feedback/releases/download/v1.3.32/MorseBox-Windows-1.3.32.exe",
      "mirror": "https://pan.quark.cn/s/024aaf232a92"
    }
  }
};
