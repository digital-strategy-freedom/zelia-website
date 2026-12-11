/* Meta Pixel com consentimento (RGPD). O Pixel só carrega depois de "Aceitar". */
(function () {
  var PIXEL_ID = '2765450787203630';
  var KEY = 'zm_cookies';
  var get = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var set = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };

  function loadPixel() {
    if (window.fbq) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
    (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
  }

  // Clique no WhatsApp = evento Contact
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (a && window.fbq) window.fbq('track', 'Contact');
  });

  var css = '#zmck{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#121530;color:#F5F2EC;border:1px solid #C9A86A;border-radius:14px;padding:16px 18px;font:14px/1.5 Montserrat,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.35)}' +
    '#zmck p{margin:0 0 12px}#zmck a{color:#E3C88F}#zmck .b{display:flex;gap:10px;justify-content:flex-end}' +
    '#zmck button{font:600 14px Montserrat,system-ui,sans-serif;border-radius:999px;padding:9px 18px;cursor:pointer}' +
    '#zmck .no{background:transparent;color:#F5F2EC;border:1px solid rgba(245,242,236,.4)}' +
    '#zmck .ok{background:linear-gradient(180deg,#E9CE92,#C9A86A 60%,#B08A4E);color:#121530;border:0}';

  function banner() {
    if (document.getElementById('zmck')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div'); d.id = 'zmck'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookies');
    d.innerHTML = '<p>Uso cookies da Meta para medir os anúncios e mostrar-lhe conteúdo relevante. Só os ativo se aceitar. <a href="privacidade.html#cookies">Saber mais</a></p>' +
      '<div class="b"><button class="no" type="button">Recusar</button><button class="ok" type="button">Aceitar</button></div>';
    document.body.appendChild(d);
    d.querySelector('.ok').onclick = function () { set('yes'); d.remove(); loadPixel(); };
    d.querySelector('.no').onclick = function () { set('no'); d.remove(); };
  }

  window.zmCookies = function () { set(''); banner(); };

  var c = get();
  if (c === 'yes') loadPixel();
  else if (c !== 'no') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', banner); else banner();
  }
})();
