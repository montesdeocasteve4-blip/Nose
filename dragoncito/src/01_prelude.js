(() => {
  const cv = document.getElementById('c');
  let ctx = cv.getContext('2d');
  const fireBtn = document.getElementById('fireBtn');
  const over = document.getElementById('over');
  const overText = document.getElementById('overText');
  const safeTop = document.createElement('div');
  safeTop.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:env(safe-area-inset-top,0px);pointer-events:none;visibility:hidden';
  document.body.appendChild(safeTop);

  const TILE = 32;
  let W = 0, H = 0, DPR = 1, ZOOM = 1, ZOOM_BASE = 1, zoomK = 1;
  let dBan = null, bannerPressed = false, bitePressed = false, potionPressed = false, tailPressed = false; // the Dragon Banner skill
  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    // fit the little room (plus a bit of the doorway) on screen
    ZOOM = ZOOM_BASE = Math.min(W / (10 * TILE), H / (8.5 * TILE));
  }

