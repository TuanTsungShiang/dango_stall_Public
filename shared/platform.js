/* 平台層：遊戲只跟這個物件說話。 */
const platform = (() => {
  const log = [];
  const ads = () => window.DangoAds;
  return {
    log,
    track(event, props) { log.push(Object.assign({ event, t: Date.now() }, props)); if (log.length > 500) log.shift(); },
    save(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 沒有儲存空間也能玩 */ } },
    load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    gameplayStart() { this.track('gameplay_start'); },
    gameplayStop() { this.track('gameplay_stop'); },
    showInterstitial(placement) { return ads() ? ads().show('interstitial', placement, '') : Promise.resolve('none'); },
    showRewarded(placement, reward) { return ads() ? ads().show('rewarded', placement, reward) : Promise.resolve('completed'); },
  };
})();
