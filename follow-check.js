/**
 * Follow Check
 *
 * EN
 * 1. Open https://www.instagram.com and log in.
 * 2. F12 → Console.
 * 3. If Chrome blocks paste, type allow pasting and press Enter.
 * 4. Paste this file and press Enter.
 * 5. Choose EN or TR in the panel, then press Start scan.
 * Lists: Following, Followers, Mutual, Not following back, You don't follow.
 * A second scan in the same browser also shows who unfollowed and new followers.
 * No password. Lists stay in this browser. Nobody is unfollowed.
 *
 * TR
 * 1. https://www.instagram.com adresine gir ve giriş yap.
 * 2. F12 → Console.
 * 3. Chrome yapıştırmayı keserse allow pasting yaz ve Enter'a bas.
 * 4. Bu dosyayı yapıştır ve Enter'a bas.
 * 5. Panelde EN veya TR seç, sonra Taramayı başlat.
 * Listeler: Takip ettiklerin, Takipçilerin, Karşılıklı, Seni takip etmiyor, Sen takip etmiyorsun.
 * Aynı tarayıcıda ikinci tarama takipten çıkanları ve yeni takipçileri de gösterir.
 * Şifre yok. Listeler bu tarayıcıda kalır. Kimse takipten çıkmaz.
 */
(() => {
  "use strict";

  const I18N = {
    en: {
      title: "Follow Check",
      signedOut: "Not signed in",
      signedIn: "Signed-in account",
      speedFast: "Fast",
      speedBalanced: "Balanced",
      speedSafe: "Safe",
      speedFastTip: "Short wait. If Instagram slows you down, the scan waits and continues.",
      speedBalancedTip: "A middle pace.",
      speedSafeTip: "Longer wait. Better for large accounts.",
      start: "Start scan",
      rescan: "Scan again",
      stop: "Stop",
      searchPlaceholder: "Search name or username",
      sort: "Sort",
      copy: "Copy usernames",
      csv: "Download CSV",
      min: "Minimize",
      close: "Close",
      stat_following: "Following",
      stat_followers: "Followers",
      stat_mutual: "Mutual",
      stat_notBack: "Not following back",
      tab_notBack: "Not following back",
      tab_mutual: "Mutual",
      tab_following: "Following",
      tab_followers: "Followers",
      tab_notFollowing: "You don't follow",
      tab_lost: "Unfollowed you",
      tab_gained: "New followers",
      hint_notBack: "Accounts you follow that don't follow you back.",
      hint_mutual: "Accounts you follow that also follow you.",
      hint_following: "Everyone you follow.",
      hint_followers: "Everyone who follows you.",
      hint_notFollowing: "Accounts that follow you, while you don't follow them.",
      hint_lost: "Followers from the previous saved scan who are gone now.",
      hint_gained: "Accounts that started following you since the previous saved scan.",
      summaryIdle: "One scan separates following, followers, mutuals, and people who don't follow back.",
      summarySignedOut: "Run this on an Instagram tab where you are logged in.",
      summaryResult: "{notBack} don't follow you back. {mutual} are mutual.",
      summaryFirst: "First scan saved. The next scan will also show who unfollowed.",
      summarySaved: "Saved scan: {when}. The next scan will also show who unfollowed.",
      summaryCompared: "Compared with {when}: {lost} unfollowed, {gained} new followers.",
      summaryUnsaved: "The browser could not store this scan, so the next comparison will not be saved.",
      emptySearch: "No account matches your search.",
      emptyLogin: "Log in to Instagram, refresh the page, and paste the script again.",
      emptyStart: "Start a scan. This list will show accounts you follow that don't follow you back.",
      emptyWait: "This comparison appears when the scan finishes. Keep this tab open.",
      emptyLoading: "Accounts are coming in…",
      emptyNone: "This list is empty.",
      unknown: "unknown",
      private: "Private",
      showMore: "Show more ({n} left)",
      shownOf: "{shown} / {total}",
      copied: "{n} usernames copied",
      pillScanning: "Scanning…",
      pillResult: "Not back: {n}",
      pillIdle: "Follow Check",
      progressFollowing: "Following: {n}{of}",
      progressFollowers: "Followers: {n}{of}",
      loadingProfile: "Reading account…",
      loadingFollowing: "Loading accounts you follow…",
      loadingFollowers: "Loading followers…",
      rateLimit: "Instagram is throttling requests. Waiting {seconds}s…",
      done: "Scan finished. {following} following, {followers} followers.",
      stopped: "Stopped",
      stopping: "Stopping…",
      stoppedRestored: "Stopped. Previous results are still here.",
      partialRestored: "Scan didn't finish. Previous results are still here. {detail}",
      stoppedIncomplete: "Stopped. The comparison needs a finished scan.",
      scanFailed: "Scan failed.",
      session: "Session could not be verified. Refresh the page, make sure you are logged in, and run the script again.",
      httpError: "Instagram responded: {status}{extra}",
      checkpoint: "Instagram is asking for a security check. Finish it on the page, then scan again.",
      rejected: "Instagram refused the request. {message}",
      rejectedGeneric: "Instagram refused the request.",
      closed: "Panel closed",
      noList: "Instagram didn't return a list. Refresh the page and try again.",
      followingEmpty: "The following list came back empty. Instagram may have cut the response off. Wait a few minutes and scan again in Safe mode.",
      followersEmpty: "The follower list came back empty. Instagram may have cut the response off. Wait a few minutes and scan again in Safe mode.",
      followingShort: "The following list looks incomplete ({received} / {expected}). No comparison was made. Wait a few minutes and scan again in Safe mode.",
      followersShort: "The follower list looks incomplete ({received} / {expected}). No comparison was made. Wait a few minutes and scan again in Safe mode.",
      statusMemory: "Showing the latest scan from this session.",
      statusSaved: "Showing the saved scan in this browser. Scan again for a current result.",
      statusNoLogin: "No login found. Sign in on instagram.com and refresh the page.",
      statusReady: "Ready. Fast mode pages through large lists. If Instagram throttles you, the scan waits.",
      listSection: "Lists",
      actions: "Actions",
      speedLabel: "Speed",
      csvUser: "username",
      csvName: "name",
      csvProfile: "profile",
      csvPrivate: "private",
      csvVerified: "verified",
      csvList: "list",
      yes: "yes",
      no: "no",
      previousScan: "previous scan",
      wrongHost: "This script only runs on instagram.com.\n\nOpen Instagram, log in, then paste this file into the console.",
      langLabel: "Language",
    },
    tr: {
      title: "Follow Check",
      signedOut: "Bu hesapta giriş görünmüyor",
      signedIn: "Giriş yapılmış hesap",
      speedFast: "Hızlı",
      speedBalanced: "Dengeli",
      speedSafe: "Güvenli",
      speedFastTip: "Kısa bekleme. Instagram yavaşlatırsa tarama kendisi bekler.",
      speedBalancedTip: "Orta tempo.",
      speedSafeTip: "Daha uzun bekleme. Büyük hesaplar için daha uygun.",
      start: "Taramayı başlat",
      rescan: "Yeniden tara",
      stop: "Durdur",
      searchPlaceholder: "Kullanıcı veya ad ara",
      sort: "Sıralama",
      copy: "Kullanıcı adlarını kopyala",
      csv: "CSV indir",
      min: "Küçült",
      close: "Kapat",
      stat_following: "Takip ettiklerin",
      stat_followers: "Takipçilerin",
      stat_mutual: "Karşılıklı",
      stat_notBack: "Seni takip etmiyor",
      tab_notBack: "Seni takip etmiyor",
      tab_mutual: "Karşılıklı",
      tab_following: "Takip ettiklerin",
      tab_followers: "Takipçilerin",
      tab_notFollowing: "Sen takip etmiyorsun",
      tab_lost: "Takipten çıkanlar",
      tab_gained: "Yeni takipçiler",
      hint_notBack: "Takip ettiğin halde seni takip etmeyen hesaplar.",
      hint_mutual: "Hem senin takip ettiğin hem seni takip eden hesaplar.",
      hint_following: "Takip ettiğin herkes.",
      hint_followers: "Seni takip eden herkes.",
      hint_notFollowing: "Seni takip eden ama senin takip etmediğin hesaplar.",
      hint_lost: "Bir önceki kayıtlı taramada takipçin olup şimdi olmayan hesaplar.",
      hint_gained: "Bir önceki kayıtlı taramadan bu yana seni takip etmeye başlayan hesaplar.",
      summaryIdle: "Tek tarama; takip ettiklerini, takipçilerini, karşılıklı takibi ve seni takip etmeyenleri ayırır.",
      summarySignedOut: "Bunu, giriş yaptığın bir Instagram sekmesinde çalıştır.",
      summaryResult: "{notBack} kişi seni geri takip etmiyor. {mutual} kişiyle karşılıklısın.",
      summaryFirst: "İlk tarama kaydedildi. Sonraki taramada takipten çıkanlar da görünür.",
      summarySaved: "Kayıtlı tarama: {when}. Sonraki taramada takipten çıkanlar da hesaplanır.",
      summaryCompared: "{when} kaydıyla karşılaştırıldı: {lost} kişi takipten çıktı, {gained} yeni takipçi.",
      summaryUnsaved: "Tarayıcı bu taramayı saklayamadı. Sonraki karşılaştırma kaydedilemez.",
      emptySearch: "Aramanla eşleşen hesap yok.",
      emptyLogin: "Instagram'a giriş yap, sayfayı yenile ve betiği yeniden yapıştır.",
      emptyStart: "Taramayı başlat. Bu listede, takip ettiğin halde seni takip etmeyen hesaplar görünür.",
      emptyWait: "Bu karşılaştırma tarama bitince hazır olur. Sekmeyi kapatma.",
      emptyLoading: "Hesaplar geliyor…",
      emptyNone: "Bu listede hesap yok.",
      unknown: "bilinmiyor",
      private: "Gizli",
      showMore: "Daha fazla göster ({n} kaldı)",
      shownOf: "{shown} / {total} hesap",
      copied: "{n} kullanıcı adı kopyalandı",
      pillScanning: "Taranıyor…",
      pillResult: "Geri yok: {n}",
      pillIdle: "Follow Check",
      progressFollowing: "Takip ettiklerin: {n}{of}",
      progressFollowers: "Takipçilerin: {n}{of}",
      loadingProfile: "Hesap bilgisi alınıyor…",
      loadingFollowing: "Takip ettiklerin alınıyor…",
      loadingFollowers: "Takipçilerin alınıyor…",
      rateLimit: "Instagram geçici olarak yavaşlattı. {seconds} sn bekleniyor…",
      done: "Tarama bitti. {following} takip, {followers} takipçi.",
      stopped: "Durduruldu",
      stopping: "Durduruluyor…",
      stoppedRestored: "Durduruldu. Önceki sonuçlar duruyor.",
      partialRestored: "Tarama yarım kaldı. Önceki sonuçlar duruyor. {detail}",
      stoppedIncomplete: "Durduruldu. Karşılaştırma için taramanın bitmesi gerekir.",
      scanFailed: "Tarama başarısız.",
      session: "Oturum doğrulanamadı. Sayfayı yenile, giriş yaptığından emin ol ve betiği yeniden çalıştır.",
      httpError: "Instagram yanıtı: {status}{extra}",
      checkpoint: "Instagram güvenlik doğrulaması istiyor. Sayfadaki adımı bitirip yeniden tara.",
      rejected: "Instagram isteği reddetti. {message}",
      rejectedGeneric: "Instagram isteği reddetti.",
      closed: "Panel kapatıldı",
      noList: "Instagram liste döndürmedi. Sayfayı yenileyip tekrar dene.",
      followingEmpty: "Takip listesi boş geldi. Instagram yanıtı kesmiş olabilir. Birkaç dakika sonra Güvenli modda yeniden tara.",
      followersEmpty: "Takipçi listesi boş geldi. Instagram yanıtı kesmiş olabilir. Birkaç dakika sonra Güvenli modda yeniden tara.",
      followingShort: "Takip listesi eksik görünüyor ({received} / {expected}). Yanlış sonuç çıkmasın diye karşılaştırma yapılmadı. Birkaç dakika sonra Güvenli modda yeniden tara.",
      followersShort: "Takipçi listesi eksik görünüyor ({received} / {expected}). Yanlış sonuç çıkmasın diye karşılaştırma yapılmadı. Birkaç dakika sonra Güvenli modda yeniden tara.",
      statusMemory: "Bu oturumdaki son tarama gösteriliyor.",
      statusSaved: "Bu tarayıcıda kayıtlı son tarama gösteriliyor. Güncel sonuç için yeniden tara.",
      statusNoLogin: "Giriş bulunamadı. instagram.com'da hesabına girip sayfayı yenile.",
      statusReady: "Hazır. Hızlı mod büyük listelerde sayfa sayfa ilerler. Instagram sınırlarsa tarama bekler.",
      listSection: "Listeler",
      actions: "İşlemler",
      speedLabel: "Hız",
      csvUser: "kullanici_adi",
      csvName: "ad",
      csvProfile: "profil",
      csvPrivate: "gizli",
      csvVerified: "onayli",
      csvList: "liste",
      yes: "evet",
      no: "hayir",
      previousScan: "önceki tarama",
      wrongHost: "Bu betik yalnızca instagram.com sekmesinde çalışır.\n\nInstagram'ı aç, giriş yap, sonra bu dosyayı konsola yapıştır.",
      langLabel: "Dil",
    },
  };

  let lang = "en";
  try {
    const savedLang = localStorage.getItem("igta-lang");
    lang = savedLang === "tr" || savedLang === "en" ? savedLang : (navigator.language || "").toLowerCase().startsWith("tr") ? "tr" : "en";
  } catch {
    lang = "en";
  }

  function t(key, vars) {
    const table = I18N[lang] || I18N.en;
    let text = table[key] || I18N.en[key] || key;
    if (vars) {
      Object.keys(vars).forEach((name) => {
        text = text.split("{" + name + "}").join(String(vars[name]));
      });
    }
    return text;
  }

  function coded(code, vars) {
    const err = new Error(code);
    err.code = code;
    err.vars = vars || {};
    return err;
  }

  function describe(error) {
    if (!error) return t("scanFailed");
    if (error.code) return t(error.code, error.vars);
    return error.message || t("scanFailed");
  }

  if (!/(^|\.)instagram\.com$/.test(location.hostname)) {
    alert(t("wrongHost"));
    return;
  }

  const APP_ID = "936619743392459";
  const SNAP_PREFIX = "igta-snap:";
  const pageNoise = /permissions-?policy|attribution-reporting|shared-storage|unload is not allowed/i;

  for (const method of ["error", "warn", "info", "log", "debug"]) {
    const original = console[method].bind(console);
    console[method] = (...args) => {
      const text = args
        .map((item) => (typeof item === "string" ? item : item && item.message ? String(item.message) : ""))
        .join(" ");
      if (pageNoise.test(text)) return;
      original(...args);
    };
  }

  document.getElementById("igta-style")?.remove();
  document.getElementById("igta-panel")?.remove();
  document.getElementById("igta-pill")?.remove();

  const TAB_IDS = ["notBack", "mutual", "following", "followers", "notFollowing", "lost", "gained"];

  function cookie(name) {
    const match = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
    return match ? decodeURIComponent(match[1]) : "";
  }

  function sleep(ms) {
    return new Promise((resolve) => {
      const start = Date.now();
      const timer = setInterval(() => {
        if (state.stop || Date.now() - start >= ms) {
          clearInterval(timer);
          resolve();
        }
      }, 80);
    });
  }

  function blankLists() {
    return {
      following: [],
      followers: [],
      mutual: [],
      notBack: [],
      notFollowing: [],
      lost: [],
      gained: [],
    };
  }

  function cloneData(value) {
    return typeof structuredClone === "function"
      ? structuredClone(value)
      : JSON.parse(JSON.stringify(value));
  }

  const userId = cookie("ds_user_id");
  let alive = true;
  let delayMs = 300;
  let penalty = 0;
  let countsKnown = false;
  let expect = { following: 0, followers: 0 };
  let toastTimer = 0;

  const state = {
    tab: "notBack",
    query: "",
    sort: "az",
    limit: 200,
    scanning: false,
    stop: false,
    complete: false,
    diffReady: false,
    started: { following: false, followers: false },
    username: "",
    summaryExtra: "",
    lists: blankLists(),
  };

  const style = document.createElement("style");
  style.id = "igta-style";
  style.textContent = `
    #igta-panel, #igta-pill, #igta-panel * { box-sizing: border-box; }
    #igta-panel {
      position: fixed; top: 12px; right: 12px; bottom: 12px;
      width: min(468px, calc(100vw - 24px));
      z-index: 2147483647; background: #14161a; color: #f4f1ea;
      border: 1px solid #262626; border-radius: 18px;
      box-shadow: 0 16px 50px rgba(0,0,0,.45);
      display: flex; flex-direction: column; overflow: hidden;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }
    #igta-panel .accent { position: absolute; left: 0; right: 0; top: 0; height: 3px; background: #1f8a62; }
    #igta-panel header { display: flex; align-items: center; gap: 8px; padding: 16px 14px 8px; }
    .brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .mark {
      width: 28px; height: 28px; border-radius: 8px; background: #f4f1ea; color: #14161a;
      display: grid; place-items: center; font-weight: 750; flex: 0 0 auto;
    }
    .header-actions { display: flex; align-items: center; gap: 6px; margin-left: auto; }
    .lang { display: flex; border: 1px solid #3a3e46; border-radius: 999px; overflow: hidden; }
    .lang button {
      border: 0; background: transparent; color: #c8c2b8; font: inherit; font-size: 12px;
      font-weight: 750; padding: 6px 9px; cursor: pointer;
    }
    .lang button.on { background: #f4f1ea; color: #14161a; }
    .label { color: #8f897f; font-size: 11px; font-weight: 750; letter-spacing: .08em; text-transform: uppercase; }
    .exports { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .exports button {
      border: 0; background: #f4f1ea; color: #14161a; border-radius: 10px; padding: 11px 8px;
      font-weight: 750; font-size: 13px; cursor: pointer; font-family: inherit;
    }
    .exports button:disabled { opacity: .35; cursor: default; }
    #igta-panel h1 { margin: 0; font-size: 16px; font-weight: 700; letter-spacing: -.02em; }
    #igta-panel .who { margin-top: 2px; color: #a8a8a8; font-size: 12px; }
    #igta-panel .spacer { flex: 1; }
    #igta-panel .iconbtn {
      width: 30px; height: 30px; border: 0; border-radius: 8px; background: transparent;
      color: #f5f5f5; cursor: pointer; font-size: 16px;
    }
    #igta-panel .iconbtn:hover { background: #161616; }
    #igta-panel .body { display: flex; flex-direction: column; gap: 8px; padding: 0 14px 10px; min-height: 0; flex: 1; }
    #igta-summary { margin: 0; color: #d6d6d6; font-size: 12.5px; line-height: 1.45; }
    #igta-speeds { display: flex; gap: 6px; }
    #igta-speeds button, #igta-tools button, #igta-go, .tabs button, .stat, #igta-more {
      font-family: inherit; cursor: pointer;
    }
    #igta-speeds button {
      flex: 1; border: 1px solid #333; background: transparent; color: #d6d6d6;
      border-radius: 999px; padding: 6px 8px; font-size: 12px;
    }
    #igta-speeds button.on { background: #f5f5f5; color: #000; border-color: #f5f5f5; }
    #igta-go {
      width: 100%; border: 0; border-radius: 10px; padding: 11px 12px;
      background: #1f8a62; color: #f4fff8; font-weight: 750; font-size: 14px;
    }
    #igta-go.stop { background: #262626; }
    #igta-go:disabled { opacity: .45; cursor: default; }
    #igta-status { min-height: 16px; color: #a8a8a8; font-size: 12px; }
    #igta-status.bad { color: #ed4956; }
    #igta-bar { height: 4px; background: #262626; border-radius: 99px; overflow: hidden; }
    #igta-bar > span { display: block; height: 100%; width: 0; background: #1f8a62; transition: width .25s ease; }
    #igta-bar.indeterminate > span { width: 35%; animation: igta-slide 1.1s ease-in-out infinite; }
    @keyframes igta-slide { from { transform: translateX(-120%); } to { transform: translateX(320%); } }
    .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
    .stat {
      text-align: left; background: #111; color: inherit; border: 1px solid #262626;
      border-radius: 12px; padding: 8px 10px;
    }
    .stat b { display: block; font-size: 18px; font-variant-numeric: tabular-nums; }
    .stat span { color: #a8a8a8; font-size: 11px; }
    .stat.on { border-color: #1f8a62; }
    .stat.warn b { color: #ed4956; }
    .stat.ok b { color: #3dce7a; }
    .tabs { display: flex; gap: 6px; overflow-x: auto; padding-bottom: 2px; }
    .tabs button {
      flex: 0 0 auto; border-radius: 999px; border: 1px solid #333; background: transparent;
      color: #f5f5f5; padding: 6px 10px; font-size: 12px;
    }
    .tabs button.on { background: #f5f5f5; color: #000; border-color: #f5f5f5; }
    .tabs button .num { font-variant-numeric: tabular-nums; }
    #igta-hint { margin: 0; color: #a8a8a8; font-size: 12px; line-height: 1.4; }
    #igta-tools { display: flex; gap: 6px; }
    #igta-q, #igta-sort {
      background: #111; color: #f5f5f5; border: 1px solid #333; border-radius: 8px; padding: 8px;
      font-family: inherit; font-size: 13px;
    }
    #igta-q { flex: 1; min-width: 0; }
    #igta-tools button {
      border: 1px solid #333; background: #111; color: #f5f5f5; border-radius: 8px; padding: 8px 10px; font-size: 12px;
    }
    #igta-tools button:disabled { opacity: .4; cursor: default; }
    #igta-listmeta { color: #8e8e8e; font-size: 11px; min-height: 14px; }
    #igta-list { overflow: auto; flex: 1; min-height: 120px; }
    #igta-list .row {
      display: flex; align-items: center; gap: 10px; padding: 8px; border-radius: 12px;
      text-decoration: none; color: inherit;
    }
    #igta-list .row:hover { background: #141414; }
    #igta-list .av {
      width: 42px; height: 42px; border-radius: 50%; background: #262626; position: relative;
      overflow: hidden; flex: 0 0 auto; display: grid; place-items: center; font-weight: 700; font-size: 14px;
    }
    #igta-list .av img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    #igta-list .txt { min-width: 0; flex: 1; }
    #igta-list .un { font-size: 14px; font-weight: 650; }
    #igta-list .un i { color: #0095f6; font-style: normal; }
    #igta-list .fn { font-size: 12px; color: #a8a8a8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    #igta-list .priv { font-size: 10px; color: #c7c7c7; border: 1px solid #333; border-radius: 99px; padding: 2px 6px; }
    #igta-empty { color: #a8a8a8; font-size: 13px; line-height: 1.45; padding: 12px 6px; }
    #igta-more {
      width: 100%; margin-top: 4px; border: 1px solid #333; background: #111; color: #f5f5f5;
      border-radius: 10px; padding: 8px; font-size: 13px;
    }
    #igta-toast {
      position: absolute; left: 50%; bottom: 16px; transform: translateX(-50%);
      background: #fff; color: #000; border-radius: 8px; padding: 8px 12px; font-size: 12px; font-weight: 650;
      opacity: 0; pointer-events: none; transition: opacity .2s;
    }
    #igta-toast.on { opacity: 1; }
    #igta-pill {
      position: fixed; right: 16px; bottom: 16px; z-index: 2147483647;
      background: #000; color: #fff; border: 1px solid #333; border-radius: 999px;
      padding: 11px 14px; cursor: pointer;
      font: 700 13px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      box-shadow: 0 8px 30px rgba(0,0,0,.4);
    }
    .igta-hidden { display: none !important; }
    @media (max-width: 640px) {
      #igta-panel { top: auto; height: min(82vh, 760px); left: 8px; right: 8px; width: auto; }
    }
  `;
  document.head.appendChild(style);

  const panel = document.createElement("section");
  panel.id = "igta-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Instagram takip analizi");
  panel.innerHTML = `
    <div class="accent"></div>
    <header>
      <div class="brand">
        <span class="mark">F</span>
        <div>
          <h1 data-i18n="title">Follow Check</h1>
          <div class="who" id="igta-user"></div>
        </div>
      </div>
      <div class="header-actions">
        <div class="lang" role="group">
          <button type="button" data-set-lang="en">EN</button>
          <button type="button" data-set-lang="tr">TR</button>
        </div>
        <button type="button" class="iconbtn" id="igta-min" data-i18n-title="min">–</button>
        <button type="button" class="iconbtn" id="igta-close" data-i18n-title="close">×</button>
      </div>
    </header>
    <div class="body">
      <p id="igta-summary"></p>
      <button type="button" id="igta-go">Start scan</button>
      <div class="field">
        <div class="label" data-i18n="speedLabel">Speed</div>
        <div id="igta-speeds">
          <button type="button" data-delay="300" class="on" data-i18n="speedFast" data-i18n-title="speedFastTip">Fast</button>
          <button type="button" data-delay="700" data-i18n="speedBalanced" data-i18n-title="speedBalancedTip">Balanced</button>
          <button type="button" data-delay="1400" data-i18n="speedSafe" data-i18n-title="speedSafeTip">Safe</button>
        </div>
      </div>
      <div id="igta-status"></div>
      <div id="igta-bar" class="igta-hidden"><span id="igta-fill"></span></div>
      <div class="label" data-i18n="listSection">Lists</div>
      <div class="stats">
        <button type="button" class="stat" data-tab="following"><b data-count="following">—</b><span data-i18n="stat_following">Following</span></button>
        <button type="button" class="stat" data-tab="followers"><b data-count="followers">—</b><span data-i18n="stat_followers">Followers</span></button>
        <button type="button" class="stat ok" data-tab="mutual"><b data-count="mutual">—</b><span data-i18n="stat_mutual">Mutual</span></button>
        <button type="button" class="stat warn on" data-tab="notBack"><b data-count="notBack">—</b><span data-i18n="stat_notBack">Not following back</span></button>
      </div>
      <div class="tabs" id="igta-tabs"></div>
      <p id="igta-hint"></p>
      <div class="label" data-i18n="actions">Actions</div>
      <div id="igta-tools">
        <input id="igta-q" type="search" placeholder="Search name or username" autocomplete="off" spellcheck="false">
        <select id="igta-sort" aria-label="Sort">
          <option value="az">A–Z</option>
          <option value="za">Z–A</option>
        </select>
      </div>
      <div class="exports">
        <button type="button" id="igta-copy" data-i18n="copy">Copy usernames</button>
        <button type="button" id="igta-csv" data-i18n="csv">Download CSV</button>
      </div>
      <div id="igta-listmeta"></div>
      <div id="igta-list"></div>
    </div>
    <div id="igta-toast"></div>
  `;

  const pill = document.createElement("button");
  pill.id = "igta-pill";
  pill.type = "button";
  pill.className = "igta-hidden";
  pill.textContent = t("pillIdle");

  const userEl = panel.querySelector("#igta-user");
  const summaryEl = panel.querySelector("#igta-summary");
  const statusEl = panel.querySelector("#igta-status");
  const barEl = panel.querySelector("#igta-bar");
  const fillEl = panel.querySelector("#igta-fill");
  const goBtn = panel.querySelector("#igta-go");
  const hintEl = panel.querySelector("#igta-hint");
  const listEl = panel.querySelector("#igta-list");
  const metaEl = panel.querySelector("#igta-listmeta");
  const tabsEl = panel.querySelector("#igta-tabs");
  const searchEl = panel.querySelector("#igta-q");
  const sortEl = panel.querySelector("#igta-sort");
  const copyBtn = panel.querySelector("#igta-copy");
  const csvBtn = panel.querySelector("#igta-csv");
  const toastEl = panel.querySelector("#igta-toast");
  const speedsEl = panel.querySelector("#igta-speeds");

  function snapKey() {
    return SNAP_PREFIX + userId;
  }

  const statusState = { key: "", vars: null, error: false };

  function setStatus(key, vars, isError) {
    statusState.key = key || "";
    statusState.vars = vars || null;
    statusState.error = !!isError;
    if (!alive) return;
    statusEl.textContent = key ? t(key, vars) : "";
    statusEl.classList.toggle("bad", !!isError);
  }

  function setProgress(fraction, indeterminate) {
    if (!alive) return;
    barEl.classList.remove("igta-hidden");
    barEl.classList.toggle("indeterminate", !!indeterminate);
    fillEl.style.width = indeterminate ? "35%" : Math.max(0, Math.min(100, Math.round(fraction * 100))) + "%";
  }

  function hideProgress() {
    if (!alive) return;
    barEl.classList.add("igta-hidden");
    barEl.classList.remove("indeterminate");
    fillEl.style.width = "0";
  }

  function toast(message) {
    if (!alive) return;
    toastEl.textContent = message;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("on"), 1600);
  }

  function paintUser() {
    if (!alive) return;
    if (!userId) userEl.textContent = t("signedOut");
    else if (state.username) userEl.textContent = "@" + state.username;
    else userEl.textContent = t("signedIn");
  }

  function countKnown(id) {
    if (state.complete) return true;
    if (id === "following") return state.started.following;
    if (id === "followers") return state.started.followers;
    return false;
  }

  function paintCounts() {
    if (!alive) return;
    for (const id of TAB_IDS) {
      const known = countKnown(id);
      const value = known ? String((state.lists[id] || []).length) : "—";
      panel.querySelectorAll('[data-count="' + id + '"]').forEach((el) => {
        el.textContent = value;
      });
      panel.querySelectorAll('[data-tabcount="' + id + '"]').forEach((el) => {
        el.textContent = known ? " " + (state.lists[id] || []).length : "";
      });
    }
  }

  function ensureTab(id) {
    let button = tabsEl.querySelector('[data-tab="' + id + '"]');
    if (button) return button;
    button = document.createElement("button");
    button.type = "button";
    button.dataset.tab = id;
    const label = document.createElement("span");
    label.className = "lbl";
    label.textContent = t("tab_" + id);
    const num = document.createElement("span");
    num.className = "num";
    num.dataset.tabcount = id;
    button.append(label, num);
    tabsEl.appendChild(button);
    return button;
  }

  function syncTabs() {
    ["notBack", "mutual", "following", "followers", "notFollowing"].forEach(ensureTab);
    const lostBtn = state.diffReady ? ensureTab("lost") : tabsEl.querySelector('[data-tab="lost"]');
    const gainedBtn = state.diffReady ? ensureTab("gained") : tabsEl.querySelector('[data-tab="gained"]');
    lostBtn?.classList.toggle("igta-hidden", !state.diffReady);
    gainedBtn?.classList.toggle("igta-hidden", !state.diffReady);
    if (!state.diffReady && (state.tab === "lost" || state.tab === "gained")) state.tab = "notBack";
    panel.querySelectorAll("[data-tab]").forEach((el) => {
      const on = el.dataset.tab === state.tab;
      el.classList.toggle("on", on);
      if (el.classList.contains("stat")) el.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function viewUsers() {
    const locale = lang === "tr" ? "tr" : "en";
    const query = state.query.trim().toLocaleLowerCase(locale);
    let rows = state.lists[state.tab] || [];
    if (query) {
      rows = rows.filter((user) => {
        const username = (user.username || "").toLocaleLowerCase(locale);
        const name = (user.name || "").toLocaleLowerCase(locale);
        return username.includes(query) || name.includes(query);
      });
    } else {
      rows = rows.slice();
    }
    const dir = state.sort === "za" ? -1 : 1;
    rows.sort((a, b) => dir * (a.username || "").localeCompare(b.username || "", locale));
    return rows;
  }

  function emptyMessage() {
    if (state.query.trim()) return t("emptySearch");
    if (!userId) return t("emptyLogin");
    if (!state.complete && !state.started.following && !state.scanning) return t("emptyStart");
    if (!state.complete && state.tab !== "following" && state.tab !== "followers") return t("emptyWait");
    if (state.scanning && (state.lists[state.tab] || []).length === 0) return t("emptyLoading");
    return t("emptyNone");
  }

  function paintList() {
    if (!alive) return;
    const rows = viewUsers();
    const shown = rows.slice(0, state.limit);
    listEl.textContent = "";
    hintEl.textContent = t("hint_" + state.tab);

    if (!shown.length) {
      const empty = document.createElement("div");
      empty.id = "igta-empty";
      empty.textContent = emptyMessage();
      listEl.appendChild(empty);
      metaEl.textContent = "";
    } else {
      const fragment = document.createDocumentFragment();
      for (const user of shown) fragment.appendChild(renderRow(user));
      if (rows.length > shown.length) {
        const more = document.createElement("button");
        more.type = "button";
        more.id = "igta-more";
        more.textContent = t("showMore", { n: rows.length - shown.length });
        fragment.appendChild(more);
      }
      listEl.appendChild(fragment);
      metaEl.textContent = t("shownOf", { shown: shown.length, total: rows.length });
    }

    const canExport = rows.length > 0;
    copyBtn.disabled = !canExport;
    csvBtn.disabled = !canExport;
  }

  function renderRow(user) {
    const link = document.createElement("a");
    link.className = "row";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    if (user.username) link.href = "https://www.instagram.com/" + encodeURIComponent(user.username) + "/";

    const avatar = document.createElement("div");
    avatar.className = "av";
    avatar.textContent = (user.username || "?").slice(0, 1).toUpperCase();
    if (user.pic) {
      const img = document.createElement("img");
      img.alt = "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.src = user.pic;
      img.addEventListener("error", () => img.remove());
      avatar.appendChild(img);
    }

    const text = document.createElement("div");
    text.className = "txt";
    const username = document.createElement("div");
    username.className = "un";
    username.textContent = user.username || t("unknown");
    if (user.verified) {
      const mark = document.createElement("i");
      mark.textContent = " ✓";
      username.appendChild(mark);
    }
    const fullName = document.createElement("div");
    fullName.className = "fn";
    fullName.textContent = user.name || "";
    text.append(username, fullName);
    link.append(avatar, text);

    if (user.priv) {
      const badge = document.createElement("span");
      badge.className = "priv";
      badge.textContent = t("private");
      link.appendChild(badge);
    }
    return link;
  }

  function paintSummary() {
    if (!alive) return;
    if (!state.complete) {
      summaryEl.textContent = userId ? t("summaryIdle") : t("summarySignedOut");
      return;
    }
    let text = t("summaryResult", {
      notBack: state.lists.notBack.length,
      mutual: state.lists.mutual.length,
    });
    const extra = state.summaryExtra;
    if (typeof extra === "string" && extra) text += " " + extra;
    else if (extra && extra.key) text += " " + t(extra.key, extra.vars);
    if (extra && extra.unsaved) text += " " + t("summaryUnsaved");
    summaryEl.textContent = text;
  }

  function paintPill() {
    if (!alive) return;
    if (state.scanning) pill.textContent = t("pillScanning");
    else if (state.complete) pill.textContent = t("pillResult", { n: state.lists.notBack.length });
    else pill.textContent = t("pillIdle");
  }

  function paint() {
    paintUser();
    paintSummary();
    paintCounts();
    syncTabs();
    paintList();
    paintPill();
    goBtn.textContent = state.scanning ? t("stop") : state.complete ? t("rescan") : t("start");
    goBtn.classList.toggle("stop", state.scanning);
    goBtn.disabled = !userId;
  }

  function slim(user) {
    if (!user) return null;
    const id = user.id || user.pk_id || (user.pk != null ? user.pk : "");
    if (id == null || id === "") return null;
    return {
      id: String(id),
      username: String(user.username || ""),
      name: String(user.full_name || user.name || ""),
      pic: String(user.profile_pic_url || user.pic || ""),
      verified: !!(user.is_verified || user.verified),
      priv: !!(user.is_private || user.priv),
    };
  }

  function packList(list, withName) {
    return list.map((user) => {
      const packed = { id: String(user.id), username: user.username || "" };
      if (withName && user.name) packed.name = user.name;
      return packed;
    });
  }

  function readSnap() {
    try {
      const raw = localStorage.getItem(snapKey());
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || data.v !== 1 || !Array.isArray(data.followers) || !Array.isArray(data.following)) return null;
      return data;
    } catch {
      return null;
    }
  }

  function writeSnap(payload) {
    const attempts = [
      payload,
      Object.assign({}, payload, {
        followers: packList(payload.followers, false),
        following: packList(payload.following, false),
        lost: packList(payload.lost || [], false),
        gained: packList(payload.gained || [], false),
      }),
    ];
    for (const attempt of attempts) {
      try {
        localStorage.setItem(snapKey(), JSON.stringify(attempt));
        return true;
      } catch {
        /* sonraki deneme daha küçük */
      }
    }
    return false;
  }

  function formatWhen(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return t("previousScan");
    return date.toLocaleString(lang === "tr" ? "tr-TR" : "en-GB");
  }

  function restoreSnap() {
    const snap = readSnap();
    if (!snap) return false;
    state.lists.followers = (snap.followers || []).map(slim).filter(Boolean);
    state.lists.following = (snap.following || []).map(slim).filter(Boolean);
    computeDerived();
    state.lists.lost = (snap.lost || []).map(slim).filter(Boolean);
    state.lists.gained = (snap.gained || []).map(slim).filter(Boolean);
    state.complete = true;
    state.started.following = true;
    state.started.followers = true;
    state.diffReady = !!snap.comparedTo;
    state.username = snap.username || "";
    const saved = formatWhen(snap.at);
    state.summaryExtra = snap.comparedTo
      ? { key: "summaryCompared", vars: { when: saved, lost: state.lists.lost.length, gained: state.lists.gained.length } }
      : { key: "summarySaved", vars: { when: saved } };
    return true;
  }

  function computeDerived() {
    const followerIds = new Set(state.lists.followers.map((user) => user.id));
    const followingIds = new Set(state.lists.following.map((user) => user.id));
    state.lists.mutual = state.lists.following.filter((user) => followerIds.has(user.id));
    state.lists.notBack = state.lists.following.filter((user) => !followerIds.has(user.id));
    state.lists.notFollowing = state.lists.followers.filter((user) => !followingIds.has(user.id));
  }

  function rememberSession() {
    window.__igTakipSonuc = {
      userId,
      username: state.username,
      lists: state.lists,
      complete: state.complete,
      diffReady: state.diffReady,
      summaryExtra: state.summaryExtra,
      at: Date.now(),
    };
  }

  async function api(path) {
    const url = path.startsWith("http") ? path : location.origin + path;
    let attempt = 0;
    while (alive) {
      if (state.stop) throw coded("stopped");
      attempt += 1;
      const response = await fetch(url, {
        credentials: "include",
        cache: "no-store",
        headers: {
          "x-ig-app-id": APP_ID,
          "x-csrftoken": cookie("csrftoken"),
          "x-requested-with": "XMLHttpRequest",
          accept: "*/*",
        },
      });

      if (response.status === 429 && attempt <= 6) {
        const header = response.headers.get("retry-after");
        let waitMs = 0;
        const seconds = Number(header);
        if (Number.isFinite(seconds) && seconds > 0) waitMs = seconds * 1000;
        else if (header && !Number.isNaN(Date.parse(header))) waitMs = Math.max(0, Date.parse(header) - Date.now());
        if (!waitMs) waitMs = attempt * 12000;
        penalty = Math.min(2500, penalty + 500);
        setStatus("rateLimit", { seconds: Math.ceil(waitMs / 1000) });
        await sleep(waitMs);
        continue;
      }

      const text = await response.text();
      let json = null;
      try {
        json = JSON.parse(text);
      } catch {
        json = null;
      }

      if (!response.ok || !json) {
        const message = json && (json.message || json.status) ? String(json.message || json.status) : "";
        if (response.status === 401 || response.status === 403 || /login/i.test(message)) {
          throw coded("session");
        }
        throw coded("httpError", { status: response.status, extra: message ? " — " + message : "" });
      }

      if (json.message === "checkpoint_required" || json.checkpoint_url) {
        throw coded("checkpoint");
      }
      if (json.status === "fail") {
        if (json.message) throw coded("rejected", { message: json.message });
        throw coded("rejectedGeneric");
      }
      return json;
    }
    throw coded("closed");
  }

  async function loadMe() {
    try {
      const data = await api("/api/v1/users/" + userId + "/info/");
      const user = data.user || data;
      if (user.username) state.username = String(user.username);
      expect.following = Number(user.following_count) || 0;
      expect.followers = Number(user.follower_count) || 0;
      countsKnown = Number.isFinite(Number(user.following_count)) && Number.isFinite(Number(user.follower_count));
      paintUser();
    } catch {
      /* toplam sayılar olmadan da liste alınabilir */
    }
  }

  async function pause() {
    await sleep(delayMs + penalty);
  }

  function updateProgress() {
    const followRatio = expect.following ? Math.min(1, state.lists.following.length / expect.following) : 0;
    const followerRatio = expect.followers ? Math.min(1, state.lists.followers.length / expect.followers) : 0;
    if (!expect.following && !expect.followers) {
      setProgress(0, true);
      return;
    }
    const fraction = state.started.followers ? 0.5 + followerRatio * 0.5 : followRatio * 0.5;
    setProgress(fraction, false);
  }

  async function fetchAll(kind) {
    const users = [];
    const seen = new Set();
    let maxId = "";
    let pageSize = 200;
    let shrunk = false;
    let dupStreak = 0;
    state.started[kind] = true;
    state.lists[kind] = users;
    paintCounts();

    for (let page = 0; page < 5000; page += 1) {
      if (state.stop) throw coded("stopped");
      let path = "/api/v1/friendships/" + userId + "/" + kind + "/?count=" + pageSize;
      if (maxId) path += "&max_id=" + encodeURIComponent(maxId);
      if (kind === "followers") path += "&search_surface=follow_list_page";

      let data;
      try {
        data = await api(path);
      } catch (error) {
        if (!shrunk && pageSize > 50 && error && error.vars && Number(error.vars.status) === 400) {
          pageSize = 50;
          shrunk = true;
          page -= 1;
          continue;
        }
        throw error;
      }

      if (!Array.isArray(data.users)) {
        throw coded("noList");
      }
      const batch = data.users;
      let added = 0;
      for (const raw of batch) {
        const user = slim(raw);
        if (!user || seen.has(user.id)) continue;
        seen.add(user.id);
        users.push(user);
        added += 1;
      }

      const total = kind === "following" ? expect.following : expect.followers;
      setStatus(kind === "following" ? "progressFollowing" : "progressFollowers", {
        n: users.length,
        of: total ? " / " + total : "",
      });
      updateProgress();
      paintCounts();
      paintPill();
      if (state.tab === kind) paintList();

      const next = data.next_max_id == null ? "" : String(data.next_max_id);
      if (!next || next === maxId || batch.length === 0) break;
      if (added === 0) {
        dupStreak += 1;
        if (dupStreak >= 2) break;
      } else {
        dupStreak = 0;
      }
      maxId = next;
      if (penalty > 0) penalty = Math.max(0, penalty - 80);
      await pause();
    }

    return users;
  }

  function assertComplete(kind) {
    if (!countsKnown) return;
    const expected = kind === "following" ? expect.following : expect.followers;
    const received = state.lists[kind].length;
    if (expected >= 20 && received === 0) {
      throw coded(kind === "following" ? "followingEmpty" : "followersEmpty");
    }
    if (expected >= 40 && received < expected * 0.7) {
      throw coded(kind === "following" ? "followingShort" : "followersShort", { received, expected });
    }
  }

  async function startScan() {
    if (!userId || state.scanning) return;

    const backup = state.complete
      ? {
          lists: cloneData(state.lists),
          diffReady: state.diffReady,
          summaryExtra: state.summaryExtra,
          username: state.username,
        }
      : null;

    state.scanning = true;
    state.stop = false;
    state.complete = false;
    state.diffReady = false;
    state.started = { following: false, followers: false };
    state.lists = blankLists();
    state.limit = 200;
    state.summaryExtra = null;
    expect = { following: 0, followers: 0 };
    countsKnown = false;
    paint();
    setStatus("loadingProfile");
    setProgress(0, true);

    try {
      await loadMe();
      if (state.stop) throw coded("stopped");
      setStatus("loadingFollowing");
      await fetchAll("following");
      if (state.stop) throw coded("stopped");
      assertComplete("following");
      setStatus("loadingFollowers");
      await fetchAll("followers");
      if (state.stop) throw coded("stopped");
      assertComplete("followers");

      computeDerived();
      const previous = readSnap();
      let lost = [];
      let gained = [];
      let comparedTo = null;
      if (previous && Array.isArray(previous.followers)) {
        const currentIds = new Set(state.lists.followers.map((user) => user.id));
        const previousIds = new Set(previous.followers.map((user) => String(user.id)));
        lost = previous.followers.map(slim).filter((user) => user && !currentIds.has(user.id));
        gained = state.lists.followers.filter((user) => !previousIds.has(user.id));
        comparedTo = previous.at || null;
      }

      state.lists.lost = lost;
      state.lists.gained = gained;
      state.diffReady = !!comparedTo;
      state.complete = true;

      const saved = writeSnap({
        v: 1,
        at: new Date().toISOString(),
        username: state.username,
        comparedTo,
        followers: packList(state.lists.followers, true),
        following: packList(state.lists.following, true),
        lost: packList(lost, true),
        gained: packList(gained, true),
      });

      const when = previous ? formatWhen(previous.at) : "";
      state.summaryExtra = comparedTo
        ? { key: "summaryCompared", vars: { when, lost: lost.length, gained: gained.length }, unsaved: !saved }
        : { key: "summaryFirst", unsaved: !saved };

      rememberSession();
      setProgress(1, false);
      setStatus("done", { following: state.lists.following.length, followers: state.lists.followers.length });
      state.tab = "notBack";
    } catch (error) {
      const stopped = error && error.code === "stopped";
      if (backup) {
        state.lists = backup.lists;
        state.complete = true;
        state.diffReady = backup.diffReady;
        state.summaryExtra = backup.summaryExtra;
        state.username = backup.username || state.username;
        state.started = { following: true, followers: true };
        rememberSession();
        hideProgress();
        if (stopped) setStatus("stoppedRestored");
        else setStatus("partialRestored", { detail: describe(error) }, true);
      } else {
        state.complete = false;
        hideProgress();
        if (stopped) setStatus("stoppedIncomplete");
        else setStatus(error && error.code ? error.code : "scanFailed", error && error.vars, true);
      }
    } finally {
      state.scanning = false;
      state.stop = false;
      paint();
    }
  }

  function csvCell(value) {
    const text = String(value ?? "");
    if (/[",\n\r]/.test(text)) return '"' + text.replace(/"/g, '""') + '"';
    return text;
  }

  function download(filename, text) {
    const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function copyNames() {
    const rows = viewUsers();
    const text = rows.map((user) => (user.username ? "@" + user.username : "")).filter(Boolean).join("\n");
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.left = "-9999px";
      panel.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    toast(t("copied", { n: rows.length }));
  }

  function exportCsv() {
    const rows = viewUsers();
    if (!rows.length) return;
    const lines = ["\uFEFF" + [t("csvUser"), t("csvName"), t("csvProfile"), t("csvPrivate"), t("csvVerified"), t("csvList")].join(",")];
    const group = t("tab_" + state.tab);
    for (const user of rows) {
      lines.push(
        [
          csvCell(user.username),
          csvCell(user.name || ""),
          csvCell(user.username ? "https://www.instagram.com/" + user.username + "/" : ""),
          user.priv ? t("yes") : t("no"),
          user.verified ? t("yes") : t("no"),
          csvCell(group),
        ].join(",")
      );
    }
    download("instagram-" + state.tab + ".csv", lines.join("\n"));
  }

  function applyI18n() {
    panel.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    panel.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const text = t(el.dataset.i18nTitle);
      el.title = text;
      el.setAttribute("aria-label", text);
    });
    searchEl.placeholder = t("searchPlaceholder");
    sortEl.setAttribute("aria-label", t("sort"));
    panel.setAttribute("aria-label", t("title"));
    const langGroup = panel.querySelector(".lang");
    if (langGroup) langGroup.setAttribute("aria-label", t("langLabel"));
    panel.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const on = btn.dataset.setLang === lang;
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    tabsEl.querySelectorAll("[data-tab]").forEach((btn) => {
      const label = btn.querySelector(".lbl");
      if (label) label.textContent = t("tab_" + btn.dataset.tab);
    });
    if (statusState.key) statusEl.textContent = t(statusState.key, statusState.vars);
  }

  panel.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      lang = btn.dataset.setLang === "tr" ? "tr" : "en";
      try {
        localStorage.setItem("igta-lang", lang);
      } catch {
        /* language still switches for this run */
      }
      applyI18n();
      paint();
    });
  });

  speedsEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-delay]");
    if (!button) return;
    delayMs = Number(button.dataset.delay) || 300;
    speedsEl.querySelectorAll("button").forEach((item) => item.classList.toggle("on", item === button));
  });

  goBtn.addEventListener("click", () => {
    if (state.scanning) {
      state.stop = true;
      setStatus("stopping");
      return;
    }
    startScan();
  });

  panel.addEventListener("click", (event) => {
    if (event.target.closest("#igta-more")) {
      state.limit += 200;
      paintList();
      return;
    }
    const tab = event.target.closest("[data-tab]");
    if (!tab || !panel.contains(tab)) return;
    state.tab = tab.dataset.tab;
    state.limit = 200;
    paint();
  });

  let searchTimer = 0;
  searchEl.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = searchEl.value;
      state.limit = 200;
      paintList();
    }, 60);
  });

  sortEl.addEventListener("change", () => {
    state.sort = sortEl.value === "za" ? "za" : "az";
    paintList();
  });

  copyBtn.addEventListener("click", () => {
    copyNames();
  });
  csvBtn.addEventListener("click", exportCsv);

  panel.querySelector("#igta-min").addEventListener("click", () => {
    panel.classList.add("igta-hidden");
    pill.classList.remove("igta-hidden");
  });
  pill.addEventListener("click", () => {
    pill.classList.add("igta-hidden");
    panel.classList.remove("igta-hidden");
  });
  panel.querySelector("#igta-close").addEventListener("click", () => {
    alive = false;
    state.stop = true;
    clearTimeout(toastTimer);
    panel.remove();
    pill.remove();
    style.remove();
  });

  panel.addEventListener("keydown", (event) => {
    event.stopPropagation();
    if (event.key === "Escape") {
      panel.classList.add("igta-hidden");
      pill.classList.remove("igta-hidden");
    }
  });
  panel.addEventListener("pointerdown", (event) => event.stopPropagation());

  const memory = window.__igTakipSonuc;
  if (memory && memory.userId === userId && memory.lists && memory.complete) {
    state.lists = memory.lists;
    state.complete = true;
    state.diffReady = !!memory.diffReady;
    state.summaryExtra = memory.summaryExtra || null;
    state.username = memory.username || "";
    state.started = { following: true, followers: true };
    setStatus("statusMemory");
  } else if (userId && restoreSnap()) {
    setStatus("statusSaved");
  } else if (!userId) {
    setStatus("statusNoLogin", null, true);
  } else {
    setStatus("statusReady");
  }

  applyI18n();
  paint();
  document.body.appendChild(panel);
  document.body.appendChild(pill);
  console.clear();
  console.info("Follow Check is open.");
})();
