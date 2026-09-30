// Hovering or focusing a post in the list shows its preview; clicking opens the post.
(function () {
  var links = document.querySelectorAll('.post-browser-list a');
  var previews = document.querySelectorAll('.post-preview');

  // A playing video keeps playing when its preview is hidden, so pause it first.
  function pauseVideos(preview) {
    preview.querySelectorAll('iframe').forEach(function (iframe) {
      iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
    });
  }

  links.forEach(function (link) {
    function select() {
      links.forEach(function (other) {
        other.classList.toggle('is-active', other === link);
      });
      previews.forEach(function (preview) {
        var hide = preview.id !== link.dataset.preview;
        if (hide) pauseVideos(preview);
        preview.hidden = hide;
      });
    }

    link.addEventListener('mouseenter', select);
    link.addEventListener('focus', select);
  });
})();
