// 鹿肉にソースを注ぐ映像：画面に入ったら一度だけ動き、注いでいる途中で止まる。押すともう一度動く。
// 動かせないときは、注いでいる瞬間の静止画（poster）がそのまま見える。
(function () {
  var v = document.getElementById('pour');
  if (!v || !('IntersectionObserver' in window)) return;
  // 動きを減らす設定・通信量を抑える設定の人には、静止画だけを見せる
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData)) return;
  var ready = true, still = v.poster;
  v.poster = v.dataset.start;
  function pour() {
    v.currentTime = 0;
    var p = v.play();
    if (p) p.catch(function (e) { if (e.name === 'NotAllowedError') v.poster = still; });
  }
  v.addEventListener('click', pour);
  new IntersectionObserver(function (es) {
    var e = es[es.length - 1];
    if (!e.isIntersecting) { v.pause(); ready = true; }
    else if (ready && e.intersectionRatio >= 0.6) { ready = false; pour(); }
  }, { threshold: [0, 0.6] }).observe(v);
})();
