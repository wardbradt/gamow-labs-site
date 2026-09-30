// Shows a YouTube thumbnail until someone presses play, then swaps in the player,
// so pages with a video don't load YouTube's player up front.
(function () {
  document.querySelectorAll('.video-embed-link').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();

      var iframe = document.createElement('iframe');
      // enablejsapi lets post-browser.js pause the video when its preview is hidden.
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.youtubeId + '?autoplay=1&enablejsapi=1';
      iframe.title = link.dataset.title;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.allowFullscreen = true;
      link.replaceWith(iframe);
    });
  });
})();
