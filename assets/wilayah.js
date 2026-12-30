/* halaman wilayah Wiracom: dibuat dari kode halaman utama */
(function(){
  var STAT_URL = 'https://firestore.googleapis.com/v1/projects/bgn-data/databases/(default)/documents/publik/statistik?key=AIzaSyAvmrl-t-bCKYYn2cKhieObZStXZ-Me7QY', WIL = document.body.dataset.wil, MAP = [{"w":"Hulu Sungai Tengah","p":[[230,348],[250,344],[268,336],[280,324],[291,334],[296,320],[323,324],[330,329],[391,342],[395,348],[408,349],[406,364],[389,364],[390,378],[368,393],[366,405],[347,403],[349,393],[318,395],[308,408],[290,399],[276,386],[250,382],[239,368]]},{"w":"Tanah Bumbu","p":[[289,700],[275,659],[264,657],[255,628],[258,620],[272,606],[282,604],[299,590],[293,586],[297,560],[304,548],[300,529],[302,507],[317,496],[318,488],[328,476],[340,472],[352,483],[378,489],[380,498],[396,521],[402,517],[440,509],[451,529],[481,543],[466,566],[460,585],[462,599],[456,607],[456,622],[449,633],[418,637],[400,651],[378,666],[365,669]]},{"w":"Tanah Laut","p":[[56,615],[116,606],[136,610],[149,620],[159,615],[170,634],[177,638],[171,655],[174,664],[185,658],[199,658],[209,652],[218,640],[249,629],[258,620],[255,628],[264,657],[275,659],[289,700],[248,717],[220,730],[193,740],[112,783],[91,785],[87,757],[90,746],[82,708],[80,686],[85,663],[84,643],[67,618]]},{"w":"Banjar","p":[[56,615],[52,608],[58,587],[54,573],[59,566],[76,571],[86,563],[90,542],[124,530],[139,519],[152,505],[152,485],[142,494],[141,472],[221,521],[252,513],[253,505],[233,499],[246,481],[280,458],[284,464],[305,462],[317,452],[324,437],[338,422],[344,436],[344,449],[326,470],[328,476],[318,488],[317,496],[302,507],[300,529],[304,548],[297,560],[293,586],[299,590],[282,604],[272,606],[249,629],[218,640],[209,652],[199,658],[185,658],[174,664],[171,655],[177,638],[170,634],[159,615],[162,612],[161,589],[129,582],[112,570],[100,593],[102,608]]},{"w":"Tabalong","p":[[222,277],[255,255],[268,256],[268,236],[286,210],[294,211],[307,182],[294,169],[274,169],[272,143],[278,130],[286,95],[284,91],[293,68],[303,63],[311,52],[314,45],[329,44],[357,22],[381,18],[393,12],[374,48],[359,53],[355,59],[360,91],[369,98],[368,118],[379,126],[373,132],[384,143],[383,176],[377,190],[382,197],[376,209],[375,216],[361,233],[341,242],[337,248],[321,255],[317,266],[297,278],[285,278],[282,290],[264,295],[246,290]]},{"w":"Hulu Sungai Utara","p":[[151,340],[150,339],[154,332],[188,305],[208,292],[222,277],[246,290],[264,295],[282,290],[274,294],[273,307],[296,320],[291,334],[280,324],[268,336],[250,344],[230,348],[187,333]]},{"w":"Hulu Sungai Selatan","p":[[151,340],[187,333],[230,348],[239,368],[250,382],[276,386],[290,399],[308,408],[318,395],[349,393],[347,403],[338,422],[324,437],[311,434],[284,450],[260,449],[250,434],[206,421],[208,411],[194,408],[187,402]]},{"w":"Balangan","p":[[296,320],[273,307],[274,294],[282,290],[285,278],[297,278],[317,266],[321,255],[337,248],[341,242],[361,233],[375,216],[376,209],[383,215],[406,214],[400,256],[407,262],[413,278],[414,303],[401,315],[399,337],[391,342],[330,329],[323,324]]},{"w":"Barito Kuala","p":[[52,608],[13,593],[16,573],[12,562],[19,546],[35,534],[39,525],[32,517],[65,486],[54,468],[65,454],[67,439],[77,444],[84,437],[79,418],[97,414],[101,398],[112,398],[124,392],[130,382],[133,358],[150,339],[150,340],[135,398],[137,416],[144,433],[134,456],[141,472],[142,494],[152,485],[152,505],[139,519],[124,530],[90,542],[71,540],[70,550],[54,573],[58,587]]},{"w":"Tapin","p":[[141,472],[134,456],[144,433],[137,416],[135,398],[150,340],[151,340],[187,402],[194,408],[208,411],[206,421],[250,434],[260,449],[284,450],[311,434],[324,437],[317,452],[305,462],[284,464],[280,458],[246,481],[233,499],[253,505],[252,513],[221,521]]},{"w":"Kotabaru","p":[[481,543],[451,529],[440,509],[402,517],[396,521],[380,498],[378,489],[352,483],[340,472],[328,476],[326,470],[344,449],[344,436],[338,422],[347,403],[366,405],[368,393],[390,378],[389,364],[406,364],[408,349],[395,348],[391,342],[399,337],[401,315],[414,303],[427,296],[429,288],[468,281],[470,286],[489,289],[502,281],[522,281],[530,289],[546,290],[569,298],[608,308],[596,350],[588,352],[586,336],[544,341],[552,349],[568,357],[558,376],[555,395],[558,419],[555,431],[543,454],[531,469],[516,469],[514,452],[486,446],[486,470],[500,472],[505,485],[526,501],[514,503],[503,512],[508,530],[505,536]]},{"w":"Kotabaru","p":[[568,610],[566,638],[556,644],[551,622],[543,617],[551,590],[574,567],[575,582]]},{"w":"Kotabaru","p":[[476,748],[468,744],[479,718],[474,704],[480,693],[477,683],[464,665],[459,640],[468,625],[470,595],[477,587],[489,551],[496,550],[528,525],[531,536],[526,573],[542,591],[540,604],[532,617],[541,627],[539,659],[542,677],[531,690],[540,707],[524,722],[514,726],[498,746]]},{"w":"Banjarbaru","p":[[102,608],[100,593],[112,570],[129,582],[161,589],[162,612],[159,615],[149,620],[136,610],[116,606]]},{"w":"Banjarmasin","p":[[59,566],[70,550],[71,540],[90,542],[86,563],[76,571]]}];
  var MARK = {'Banjarbaru':[150,612],'Hulu Sungai Utara':[210,306],'Banjar':[285,540],'Tapin':[178,470],'Banjarmasin':[64,562],'Hulu Sungai Tengah':[330,362],'Tanah Laut':[184,693],'Hulu Sungai Selatan':[240,400],'Barito Kuala':[84,474]};
  var $ = function(i){ return document.getElementById(i); }, all = function(s, r){ return [].slice.call((r || document).querySelectorAll(s)); };
  var tenang = matchMedia('(prefers-reduced-motion: reduce)').matches, sentuh = matchMedia('(pointer: coarse)').matches;
  var LIST = [], N = {}; // N: jumlah dapur tersambung per wilayah
  function esc(t){ return String(t).replace(/[&<>"']/g, function(c){ return '&#' + c.charCodeAt(0) + ';'; }); }
  function tgl(ms){ return new Date(ms).toLocaleDateString('id-ID', {day: 'numeric', month: 'short'}); }
  function lihat(el, f, opt){ if (!('IntersectionObserver' in window)) return f(true); new IntersectionObserver(function(e){ f(e[e.length - 1].isIntersecting); }, opt || {}).observe(el); }

  /* judul: kata muncul satu per satu */
  var j = $('judul'), kata = j.textContent.split(' ');
  j.setAttribute('aria-label', j.textContent);
  j.innerHTML = kata.map(function(k, i){ return '<span aria-hidden="true"><i style="--i:' + i + '">' + esc(k) + '</i></span>'; }).join(' ');

  /* muncul saat digulir */
  all('.rv').forEach(function(el){
    var io = 'IntersectionObserver' in window && !tenang ? new IntersectionObserver(function(e){ if (e[0].isIntersecting){ el.classList.add('in'); io.disconnect(); } }, {threshold: .12, rootMargin: '0px 0px -6% 0px'}) : null;
    io ? io.observe(el) : el.classList.add('in');
  });
  /* animasi berulang berhenti saat bagiannya tidak terlihat */
  all('section, footer, .tk').forEach(function(s){ lihat(s, function(v){ s.classList.toggle('diam', !v); }, {rootMargin: '120px'}); });

  /* ---------- data dapur ---------- */
  function pendek(n){
    var t = n.replace(/\s+/g, ' ').trim().replace(/^sppg\s+/i, '').replace(/^(kota|kabupaten|kab\.?)\s+/i, '').replace(/^(banjarbaru|banjarmasin|banjar|tanah laut|hulu sungai (selatan|tengah|utara)|martapura|pelaihari)\s+/i, '').replace(/^(utara|selatan|timur|barat|tengah)\s+(?=\S)/i, '') || n;
    var w = t.split(' '); if (t.length > 18 && w.length > 2) t = w.slice(-2).join(' ');
    return t.toLowerCase().replace(/(^|[\s\-\/(])([a-z])/g, function(m, a, b){ return a + b.toUpperCase(); });
  }
  function baca(doc){
    return ((((doc.fields || {}).sppg || {}).arrayValue || {}).values || []).map(function(v){
      var m = (v.mapValue || {}).fields || {}, s = function(k){ return (m[k] || {}).stringValue || ''; };
      var st = s('st') || 'wait';
      return {nama: pendek(s('nama').trim()), ada: !!s('nama').trim(), st: st === 'free' ? 'wait' : st, wil: s('wil') || 'Lainnya', t: m.done ? Number(m.done.integerValue || m.done.doubleValue || 0) : 0};
    }).filter(function(p){ return p.ada; });
  }
  var CACHE = 'wiracom-statistik-v1', LED = {done: 'Tersambung', work: 'Sedang dipasang', wait: 'Antre'};
  function pakai(doc){
    var s = baca(doc); if (!s.length) return; LIST = s; N = {};
    s.forEach(function(p){ if (p.st === 'done') N[p.wil] = (N[p.wil] || 0) + 1; });
    var U = {done: 0, work: 1, wait: 2}, l = s.filter(function(p){ return p.wil === WIL; }).sort(function(a, b){ return U[a.st] - U[b.st] || b.t - a.t; }), n = N[WIL] || 0, b = l.length - n;
    $('n').textContent = n; $('n2').textContent = n;
    $('rinci').innerHTML = l.length ? '<div class="rc"><div class="rb" aria-hidden="true"><i style="flex:' + n + '"></i><i style="flex:' + b + '"></i></div><p><i class="led"></i><b>' + n + '</b> dapur sudah tersambung</p><p class="' + (b ? 'bl' : 'ok') + '"><i class="led wait"></i><b>' + b + '</b> dapur belum tersambung</p></div>' : '<p>Dapur Anda bisa jadi yang pertama di wilayah ini.</p>';
    $('daf').innerHTML = l.map(function(p, i){ return '<li style="--i:' + i + '"><i class="led ' + p.st + '"></i>' + esc(p.nama) + '<time>' + (p.t && p.st === 'done' ? tgl(p.t) : LED[p.st] || '') + '</time></li>'; }).join('');
  }
  try { var cd = JSON.parse(localStorage.getItem(CACHE)); if (cd && Date.now() - cd.t < 6048e5) pakai(cd.doc); } catch(e){}
  fetch(STAT_URL, {cache: 'no-store'}).then(function(r){ if (!r.ok) throw 0; return r.json(); }).then(function(d){ pakai(d); try { localStorage.setItem(CACHE, JSON.stringify({t: Date.now(), doc: d})); } catch(e){} })
    .catch(function(){ if (!LIST.length) $('rinci').innerHTML = '<p>Data belum bisa dimuat. Lihat <a href="/#wilayah">peta wilayah di halaman utama</a>.</p>'; });
  (function(){
    var cv = $('holo'), g = cv.getContext('2d'), W, H, S, CX, CY, hp, jalan = false, lalu = 0, wkt = 0, px = 0, py = 0, mx = 0, my = 0, sin = Math.sin, cos = Math.cos;
    var cp, sp, ca, sa;
    var B = MAP.map(function(m){
      var P = m.p.map(function(q){ return [(q[0] - 290) / 400, (q[1] - 430) / 400]; }), A = 0, x = 0, y = 0;
      P.forEach(function(a, i){ var b = P[(i + 1) % P.length]; A += a[0] * b[1] - b[0] * a[1]; x += a[0]; y += a[1]; });
      return {w: m.w, P: P, s: A > 0 ? 1 : -1, c: [x / P.length, y / P.length], h: .03};
    });
    var T = Object.keys(MARK).map(function(w, i){ return {w: w, x: (MARK[w][0] - 290) / 400, y: (MARK[w][1] - 430) / 400, f: i * .37}; });
    var D = []; for (var i = 0; i < 46; i++) D.push([Math.random() * 3.4 - 1.7, Math.random() * 3 - 1.5, Math.random() * 1.7, Math.random() * .1 + .03]);
    var FK = MARK[WIL], FX = (FK[0] - 290) / 400 * .75, FY = (FK[1] - 430) / 400 * .75, HUB = [FX + .02, FY - .05, .95];
    function ukur(){
      var r = cv.getBoundingClientRect(), d = Math.min(sentuh ? 1.5 : 1.75, devicePixelRatio || 1);
      W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
      hp = innerWidth <= 900; S = hp ? Math.min(W * .47, H * .4) : Math.min(W * .3, H * .43); CX = hp ? W * .5 : W * .7; CY = hp ? H * .57 : H * .685;
    }
    function pr(x, y, z){ x -= FX; y -= FY; var a = x * ca - y * sa, b = x * sa + y * ca, k = 4.6 / (4.6 - b * cp - z * sp * .4); return [CX + a * S * k, CY + (b * sp - z * cp) * S * k, k]; }
    function garis(a, b){ g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); }
    function isi(q, c){ g.fillStyle = c; g.beginPath(); q.forEach(function(p, i){ i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.closePath(); g.fill(); }
    function kotak(z, t, l, putar){
      var q = [[-l, -l], [l, -l], [l, l], [-l, l]].map(function(p){ return [HUB[0] + p[0] * cos(putar) - p[1] * sin(putar), HUB[1] + p[0] * sin(putar) + p[1] * cos(putar)]; });
      var a = q.map(function(p){ return pr(p[0], p[1], z); }), b = q.map(function(p){ return pr(p[0], p[1], z + t); });
      for (var i = 0; i < 4; i++){ var k = (i + 1) % 4; if (a[i][0] > a[k][0]){ isi([a[i], a[k], b[k], b[i]], i % 2 ? '#0B4E48' : '#0A3B34');
        g.fillStyle = Math.floor(wkt / 300 + i + z * 9) % 3 ? '#39FF88' : '#35DFFF'; for (var n = 1; n < 5; n++){ var f = n / 6; g.fillRect(a[i][0] + (a[k][0] - a[i][0]) * f - 2, (a[i][1] + b[i][1]) / 2 + ((a[k][1] + b[k][1]) - (a[i][1] + b[i][1])) / 2 * f - 2, 4, 4); } } }
      isi(b, '#0F6E60'); g.strokeStyle = 'rgba(57,255,136,.9)'; g.lineWidth = 1.4; g.stroke();
    }
    function gambar(dt){
      wkt += dt; px += (mx - px) * .05; py += (my - py) * .05;
      var gul = Math.min(1, scrollY / innerHeight), sudut = -.32 + sin(wkt / 5200) * .13 + px * .35 + gul * .7, tl = .66 + py * .1 - gul * .22;
      ca = cos(sudut); sa = sin(sudut); sp = sin(tl); cp = cos(tl);
      g.clearRect(0, 0, W, H);
      /* lantai kisi */
      g.lineWidth = 1; g.strokeStyle = 'rgba(0,229,160,.13)'; g.beginPath();
      for (var i = -7; i <= 7; i++){ garis(pr(i * .3, -2.1, 0), pr(i * .3, 2.1, 0)); garis(pr(-2.1, i * .3, 0), pr(2.1, i * .3, 0)); } g.stroke();
      for (i = 0; i < 2; i++){ var r = ((wkt / 3600 + i / 2) % 1); g.strokeStyle = 'rgba(53,223,255,' + (.4 * (1 - r)) + ')'; g.beginPath(); for (var a = 0; a <= 40; a++){ var q = pr(cos(a / 6.366) * r * 2, sin(a / 6.366) * r * 2, 0); a ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); }
      /* wilayah 3D, yang jauh digambar dulu */
      B.forEach(function(b){ var n = N[b.w] || 0, to = b.w === WIL ? .42 : n ? .07 + n * .03 : .03; b.h += (to - b.h) * (tenang ? 1 : Math.min(1, dt / 520)); b.o = b.c[0] * sa + b.c[1] * ca; });
      B.sort(function(a, b){ return a.o - b.o; }).forEach(function(b){
        var n = N[b.w] || 0, lo = b.P.map(function(p){ return pr(p[0], p[1], 0); }), hi = b.P.map(function(p){ return pr(p[0], p[1], b.h); });
        g.fillStyle = b.w === WIL ? '#0C5E78' : n ? '#07493A' : '#0A211B'; g.strokeStyle = n ? 'rgba(0,229,160,.35)' : 'rgba(0,229,160,.12)'; g.lineWidth = 1;
        g.beginPath();
        for (var i = 0; i < b.P.length; i++){ var k = (i + 1) % b.P.length, u = b.P[i], v = b.P[k], dx = (v[0] - u[0]) * ca - (v[1] - u[1]) * sa; if (-dx * b.s <= 0) continue; g.moveTo(lo[i][0], lo[i][1]); g.lineTo(lo[k][0], lo[k][1]); g.lineTo(hi[k][0], hi[k][1]); g.lineTo(hi[i][0], hi[i][1]); g.closePath(); }
        g.fill('nonzero'); g.stroke();
        isi(hi, b.w === WIL ? '#35DFFF' : n ? '#07614A' : '#123028'); g.strokeStyle = b.w === WIL ? '#FFFFFF' : n ? '#29C592' : 'rgba(0,229,160,.4)'; g.lineWidth = n ? 1.5 : 1; g.stroke();
      });
      /* garis cahaya ke pusat */
      g.globalCompositeOperation = 'lighter';
      T.forEach(function(t){
        var n = N[t.w] || (t.w === WIL ? 1 : 0); if (!n) return; var z = t.w === WIL ? .42 : .07 + n * .03, a = pr(t.x, t.y, z), e = pr(HUB[0], HUB[1], HUB[2]), c = pr(t.x * .85, t.y * .85, .85);
        g.lineWidth = 7; g.strokeStyle = 'rgba(0,229,160,.10)'; g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(c[0], c[1], e[0], e[1]); g.stroke();
        g.lineWidth = 1.5; g.strokeStyle = 'rgba(57,255,136,.75)'; g.stroke();
        for (var i = 0; i < 2; i++){ var k = (wkt / 2600 + t.f + i / 2) % 1, m = 1 - k, x = m * m * a[0] + 2 * m * k * c[0] + k * k * e[0], y = m * m * a[1] + 2 * m * k * c[1] + k * k * e[1];
          g.fillStyle = 'rgba(53,223,255,.25)'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.fillStyle = '#E8FFFB'; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); }
        g.fillStyle = 'rgba(57,255,136,.3)'; g.beginPath(); g.arc(a[0], a[1], 9, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(a[0], a[1], 3, 0, 7); g.fill();
      });
      D.forEach(function(d){ var q = pr(d[0], d[1], (d[2] + wkt / 1000 * d[3]) % 1.8); g.fillStyle = 'rgba(140,255,214,.55)'; g.fillRect(q[0], q[1], 2 * q[2], 2 * q[2]); });
      var h = pr(HUB[0], HUB[1], HUB[2] + .1), gr = g.createRadialGradient(h[0], h[1], 0, h[0], h[1], S * .62); gr.addColorStop(0, 'rgba(0,229,160,.5)'); gr.addColorStop(1, 'rgba(0,229,160,0)'); g.fillStyle = gr; g.fillRect(h[0] - S, h[1] - S, S * 2, S * 2);
      g.globalCompositeOperation = 'source-over';
      var ay = tenang ? 0 : sin(wkt / 1400) * .025, pt = wkt / 5200; for (i = 0; i < 3; i++) kotak(HUB[2] + ay + i * .115, .085, .19, pt);
      h = pr(HUB[0], HUB[1], HUB[2] + .43); g.fillStyle = '#F5FFF9'; g.font = '700 ' + (hp ? 15 : 17) + "px 'Space Grotesk',sans-serif"; g.textAlign = 'center'; g.fillText('Pusat BGN', h[0], h[1]);
    }
    var lewat = false;
    function putar(t){ if (!jalan) return; requestAnimationFrame(putar); if (sentuh && (lewat = !lewat)) return; var dt = Math.min(60, t - (lalu || t)); lalu = t; gambar(dt); }
    ukur(); gambar(0); addEventListener('resize', function(){ ukur(); gambar(0); });
    if (tenang){ setTimeout(function(){ gambar(0); }, 1500); setTimeout(function(){ gambar(0); }, 5000); return; }
    function cek(v){ var j = v && !document.hidden; if (j && !jalan){ jalan = true; lalu = 0; requestAnimationFrame(putar); } else if (!j) jalan = false; }
    var tampak = true; lihat(cv, function(v){ tampak = v; cek(v); }); document.addEventListener('visibilitychange', function(){ cek(tampak); });
    if (!sentuh) addEventListener('pointermove', function(e){ mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, {passive: true});
  })();

  addEventListener('scroll', function(){ $('wf').classList.toggle('x', scrollY < innerHeight * .8); }, {passive: true});
})();
