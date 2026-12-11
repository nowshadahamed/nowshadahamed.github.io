/* =========================================================
   VISITOR ANALYTICS — GoatCounter (free, no cookies, no banner)

   1. Sign up: https://www.goatcounter.com/signup
   2. Choose a code (e.g. "nowshadahamed"); your dashboard will be
      https://nowshadahamed.goatcounter.com
   3. Put the SAME code below. Done.

   Optional: GoatCounter → Settings → tick "Allow adding visitor counts
   on your website" to show the public visit counter in the footer.
   ========================================================= */
var GOATCOUNTER_CODE = 'nowshadahamed';

(function () {
  if (!GOATCOUNTER_CODE) return;
  var h = location.hostname;
  // Don't count your own local testing
  if (location.protocol === 'file:' || h === 'localhost' || h === '127.0.0.1') return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER_CODE + '.goatcounter.com/count');
  document.head.appendChild(s);

  // Public total-visits badge (only if the page has #visit-counter)
  document.addEventListener('DOMContentLoaded', function () {
    var box = document.getElementById('visit-counter');
    if (!box) return;
    fetch('https://' + GOATCOUNTER_CODE + '.goatcounter.com/counter/TOTAL.json')
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (d) {
        document.getElementById('visit-count').textContent = d.count;
        box.hidden = false;
      })
      .catch(function () {});
  });
})();
