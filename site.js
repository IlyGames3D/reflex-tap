(function () {
  var s = window.GAME || {};
  // the App Store button
  if (s.appStore) document.querySelectorAll('.get').forEach(function (b) {
    var a = document.createElement('a');
    a.className = 'get'; a.href = s.appStore; a.innerHTML = b.innerHTML;
    a.querySelector('span').textContent = 'Get it on the App Store';
    b.replaceWith(a);
  });
  // the email address
  if (s.email) document.querySelectorAll('[data-email]').forEach(function (e) {
    var a = document.createElement('a');
    a.href = 'mailto:' + s.email; a.textContent = s.email;
    e.replaceChildren(a);
  });
  // the film stands still for people who asked for less motion
  var v = document.querySelector('video');
  if (v && matchMedia('(prefers-reduced-motion:reduce)').matches) { v.pause(); v.removeAttribute('autoplay'); v.controls = true; }
})();
