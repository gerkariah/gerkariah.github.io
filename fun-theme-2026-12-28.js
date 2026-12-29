/* Keeps inner pages in the same mode the visitor picked on the home page.
   Load in <head> (not deferred) so the page never flashes the wrong look. */
(function () {
  var root = document.documentElement;
  function get() { try { return localStorage.getItem('mode') === 'fun' ? 'fun' : 'resume'; } catch (e) { return 'resume'; } }
  function apply(m) { root.classList.toggle('fun', m === 'fun'); }
  apply(get());

  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.querySelector('.nav-inner');
    if (!bar) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mode-btn';
    btn.title = 'Switch between résumé mode and fun mode';
    function label() {
      var on = get() === 'fun';
      btn.textContent = on ? 'R\u00e9sum\u00e9 mode' : 'Fun mode';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    btn.addEventListener('click', function () {
      var m = get() === 'fun' ? 'resume' : 'fun';
      try { localStorage.setItem('mode', m); } catch (e) { }
      apply(m); label();
    });
    label();
    bar.appendChild(btn);
  });
})();
