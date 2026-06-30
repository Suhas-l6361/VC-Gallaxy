(function () {
  var MAX_ICON = '<svg class="video-fs-icon video-fs-icon--max" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>';
  var MIN_ICON = '<svg class="video-fs-icon video-fs-icon--min" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 4H4v5M20 9V4h-5M4 15v5h5M15 20h5v-5"/></svg>';

  function getFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function isFrameFullscreen(frame) {
    return getFullscreenElement() === frame;
  }

  function updateFsButton(btn, frame) {
    var isFs = isFrameFullscreen(frame);
    btn.innerHTML = isFs ? MIN_ICON : MAX_ICON;
    btn.setAttribute('aria-label', isFs ? 'Exit fullscreen' : 'Enter fullscreen');
    frame.classList.toggle('is-fullscreen', isFs);
  }

  function enterFullscreen(frame, video) {
    if (frame.requestFullscreen) {
      frame.requestFullscreen().catch(function () {});
    } else if (frame.webkitRequestFullscreen) {
      frame.webkitRequestFullscreen();
    } else if (video && video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    } else if (video && video.requestFullscreen) {
      video.requestFullscreen().catch(function () {});
    }
  }

  function exitFullscreen() {
    if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    }
  }

  function attachToFrame(frame) {
    if (!frame || frame.dataset.fsReady === '1') return;
    var video = frame.querySelector('video');
    if (!video) return;

    frame.dataset.fsReady = '1';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'video-fs-btn';
    btn.innerHTML = MAX_ICON;
    btn.setAttribute('aria-label', 'Enter fullscreen');

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      e.preventDefault();
      if (isFrameFullscreen(frame)) {
        exitFullscreen();
      } else {
        if (video.paused) {
          video.play().catch(function () {});
          frame.closest('.video-card')?.classList.add('is-playing');
        }
        enterFullscreen(frame, video);
      }
    });

    frame.appendChild(btn);
    updateFsButton(btn, frame);

    function onFsChange() {
      updateFsButton(btn, frame);
    }
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
  }

  window.initVideoFullscreenControls = function (root) {
    var scope = typeof root === 'string' ? document.querySelector(root) : (root || document);
    if (!scope) return;
    scope.querySelectorAll('.video-frame').forEach(attachToFrame);
  };
})();
