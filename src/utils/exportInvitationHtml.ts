import QRCode from 'qrcode';
import { WEDDING_DATA, WeddingConfig } from '../config/wedding';

export async function exportInvitationHtml(
  shareUrl: string,
  data: WeddingConfig = WEDDING_DATA
): Promise<void> {
  const qrDataUrl = await QRCode.toDataURL(shareUrl, {
    width: 280,
    margin: 2,
    color: {
      dark: '#1C1712',
      light: '#FAF6EE',
    },
  });

  const mapsUrl =
    data.customGoogleMapsUrl?.trim() ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      data.locationDisplay
    )}`;

  const html = `<!doctype html>
<html lang="ckb" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${data.siteTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cormorant+Garamond:wght@600;700&family=Vazirmatn:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { overflow-x: clip; font-family: 'Vazirmatn', system-ui, sans-serif; background: #FAF6EE; color: #1C1712; }
    .font-display { font-family: 'Amiri', 'Vazirmatn', serif; }
    .font-editorial { font-family: 'Cormorant Garamond', 'Amiri', serif; }
    .gold-3d {
      background: linear-gradient(135deg, #8F671C 0%, #D4AF37 32%, #F6E7B4 50%, #C89D3C 72%, #7F5915 100%);
      -webkit-background-clip: text; background-clip: text; color: transparent;
      filter: drop-shadow(0 2px 2px rgba(28,23,18,0.16));
    }
    .gold-btn {
      background: linear-gradient(135deg, #A37A27 0%, #D8B458 50%, #B58B32 100%);
      color: #1A1308; border: none; padding: 14px 28px; border-radius: 12px;
      font-weight: 600; font-size: 16px; cursor: pointer; text-decoration: none;
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      box-shadow: 0 10px 24px -8px rgba(184,138,54,0.5);
    }
    /* Embossed Envelope Curtain */
    #curtain {
      position: fixed; inset: 0; z-index: 50; height: 100dvh; width: 100%;
      background: radial-gradient(circle at 50% 50%, #FFF9E6 0%, #F7DF9C 45%, #FAF2DE 100%);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      overflow: hidden; transition: opacity 0.6s ease;
    }
    #curtain.hidden { opacity: 0; pointer-events: none; }
    .flap { position: absolute; inset: 0; pointer-events: none; transition: transform 0.9s cubic-bezier(0.22,1,0.36,1), opacity 0.8s ease; }
    .flap-top { clip-path: polygon(0 0, 100% 0, 50% 52%); background: linear-gradient(180deg, #EDE4D3 0%, #FCF9F2 100%); }
    .flap-bottom { clip-path: polygon(0 100%, 50% 48%, 100% 100%); background: linear-gradient(180deg, #FBF8F1 0%, #EAE0CE 100%); }
    .flap-left { clip-path: polygon(0 0, 52% 50%, 0 100%); background: linear-gradient(110deg, #F3ECE0 0%, #FAF6EE 100%); }
    .flap-right { clip-path: polygon(100% 0, 48% 50%, 100% 100%); background: linear-gradient(250deg, #F3ECE0 0%, #FAF6EE 100%); }
    #curtain.opening .flap-top { transform: translateY(-105%); opacity: 0.1; }
    #curtain.opening .flap-bottom { transform: translateY(105%); opacity: 0.1; }
    #curtain.opening .flap-left { transform: translateX(-105%); opacity: 0.1; }
    #curtain.opening .flap-right { transform: translateX(105%); opacity: 0.1; }
    #seal-box { position: relative; z-index: 10; text-align: center; padding: 24px; transition: opacity 0.5s ease, transform 0.5s ease; }
    #curtain.opening #seal-box { opacity: 0; transform: scale(1.12); }
    .wax-seal {
      width: 132px; height: 132px; border-radius: 50%; margin: 16px auto;
      background: radial-gradient(circle at 38% 32%, #FFFFFF 0%, #F5EEE2 55%, #D9C9AE 100%);
      border: 3px solid #FFFFFF; box-shadow: 0 12px 26px rgba(92,70,34,0.28);
      display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer;
    }
    .open-pill {
      margin-top: 16px; background: linear-gradient(180deg, #FCFAF5 0%, #EFE7D9 100%);
      border: 1px solid rgba(184,152,94,0.4); color: #3D2E16;
      padding: 12px 30px; border-radius: 12px; font-weight: 600; font-size: 17px; cursor: pointer;
      box-shadow: 0 6px 16px rgba(120,96,56,0.18);
    }
    .container { max-width: 820px; margin: 0 auto; padding: 36px 18px 88px; }
    .card {
      background: rgba(255,252,245,0.88); border: 1px solid rgba(184,138,54,0.28);
      border-radius: 24px; padding: 36px 24px; text-align: center; margin-bottom: 28px;
      box-shadow: 0 20px 50px -24px rgba(155,116,36,0.24);
    }
    .countdown { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 20px; direction: ltr; }
    .cd-cell { background: #FAF6EE; border: 1px solid rgba(184,138,54,0.28); border-radius: 16px; padding: 16px 8px; }
    .cd-val { font-family: 'Cormorant Garamond', serif; font-size: 36px; font-weight: 700; display: block; }
    .float-btn {
      position: fixed; bottom: 18px; z-index: 40; width: 48px; height: 48px; border-radius: 50%;
      background: #1C1712; color: #F3E5AB; border: 1px solid rgba(212,175,55,0.6);
      font-size: 18px; cursor: pointer; display: none; align-items: center; justify-content: center;
      box-shadow: 0 8px 20px rgba(0,0,0,0.2);
    }
    #btn-music { left: 18px; }
    #btn-scroll { right: 18px; }
    @media (max-width: 600px) { .countdown { grid-template-columns: repeat(2, 1fr); } }
  </style>
</head>
<body>
  <div id="curtain">
    <div class="flap flap-left"></div>
    <div class="flap flap-right"></div>
    <div class="flap flap-bottom"></div>
    <div class="flap flap-top"></div>
    <div id="seal-box">
      <h1 class="font-display" style="font-size:28px;color:#3D2E16;margin-bottom:8px;">${data.welcomeTitleKu}</h1>
      <button type="button" class="wax-seal" onclick="openInvite()">
        <span class="font-editorial gold-3d" style="font-size:34px;font-weight:700;" dir="ltr">A&amp;S</span>
        <span class="font-display" style="font-size:13px;color:#8E6A22;">أ &amp; س</span>
      </button>
      <br />
      <button type="button" class="open-pill" onclick="openInvite()">${data.openButtonKu}</button>
    </div>
  </div>

  <main class="container">
    <section class="card">
      <p class="font-display gold-3d" style="font-size:34px;font-weight:700;margin-bottom:14px;">${data.bismillah}</p>
      <p style="font-size:18px;color:#4A3F33;margin-bottom:10px;">${data.invitationIntro}</p>
      <p style="font-size:19px;font-weight:600;margin-bottom:20px;">${data.invitationBody}</p>
      <h2 class="font-display gold-3d" style="font-size:46px;font-weight:700;margin-bottom:16px;">💍 ${data.coupleDisplayKu} 💍</h2>
      <p style="font-size:17px;color:#4A3F33;margin-bottom:24px;">${data.invitationClosing}</p>
      <div style="border-top:1px solid rgba(184,138,54,0.25);padding-top:20px;display:grid;gap:10px;">
        <p><strong>زاوا:</strong> ${data.groom} &nbsp;·&nbsp; <strong>بووک:</strong> ${data.bride}</p>
        <p dir="ltr" class="font-editorial" style="font-size:22px;font-weight:700;">${data.dateDisplay} &nbsp;·&nbsp; ${data.timeDisplay}</p>
        <p style="font-size:18px;font-weight:600;">${data.locationDisplay}</p>
      </div>
    </section>

    <section class="card">
      <h3 class="font-display" style="font-size:26px;margin-bottom:6px;">ئەو کاتەی ماوە بۆ شادییەکەمان</h3>
      <div class="countdown">
        <div class="cd-cell"><span class="cd-val gold-3d" id="cd-d">00</span><span>ڕۆژ</span></div>
        <div class="cd-cell"><span class="cd-val gold-3d" id="cd-h">00</span><span>کاتژمێر</span></div>
        <div class="cd-cell"><span class="cd-val gold-3d" id="cd-m">00</span><span>خولەک</span></div>
        <div class="cd-cell"><span class="cd-val gold-3d" id="cd-s">00</span><span>چرکە</span></div>
      </div>
    </section>

    <section class="card">
      <h3 class="font-display" style="font-size:26px;margin-bottom:10px;">شوێنی ئاهەنگ</h3>
      <p style="font-size:18px;margin-bottom:18px;">${data.locationDisplay}</p>
      <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="gold-btn">کردنەوە لە Google Maps</a>
    </section>

    <section class="card">
      <h3 class="font-display" style="font-size:24px;margin-bottom:14px;">سکان بکە بۆ کردنەوەی ماڵپەڕی بانگهێشتنامە</h3>
      <img src="${qrDataUrl}" alt="QR Code" style="width:190px;height:190px;border-radius:12px;border:1px solid rgba(184,138,54,0.35);margin-bottom:14px;" />
      <p class="font-display gold-3d" style="font-size:28px;font-weight:700;">${data.coupleDisplayAr}</p>
    </section>
  </main>

  <button type="button" id="btn-music" class="float-btn" onclick="toggleMusic()" aria-label="Music">♪</button>
  <button type="button" id="btn-scroll" class="float-btn" onclick="toggleScroll()" aria-label="Auto Scroll">↓</button>

  <script>
    var audioCtx = null, masterGain = null, musicPlaying = false, musicTimer = null, stepIdx = 0;
    var chords = [[146.83,220,293.66,369.99,440,587.33],[123.47,185,246.94,293.66,369.99,493.88],[196,246.94,293.66,369.99,440,587.33],[110,164.81,220,277.18,329.63,440]];
    var arp = [0,2,3,4,5,4,3,2];
    function playTone(f, d, v, t) {
      if (!audioCtx || !masterGain) return;
      var now = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = t; o.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(v, now + 0.08); g.gain.exponentialRampToValueAtTime(0.0001, now + d);
      o.connect(g); g.connect(masterGain); o.start(now); o.stop(now + d + 0.05);
    }
    function tickMusic() {
      if (!musicPlaying) return;
      var c = chords[Math.floor(stepIdx / 8) % chords.length], p = stepIdx % 8;
      if (p === 0) { playTone(c[0], 4, 0.12, 'sine'); playTone(c[1], 3.8, 0.08, 'sine'); }
      playTone(c[arp[p]], 1.8, 0.08, 'triangle');
      stepIdx++; musicTimer = setTimeout(tickMusic, 540);
    }
    function startMusic() {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) { audioCtx = new Ctx(); masterGain = audioCtx.createGain(); masterGain.gain.value = 0.45; masterGain.connect(audioCtx.destination); }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      if (musicPlaying) return;
      musicPlaying = true; tickMusic();
      document.getElementById('btn-music').textContent = '❚❚';
    }
    function toggleMusic() {
      if (musicPlaying) { musicPlaying = false; clearTimeout(musicTimer); document.getElementById('btn-music').textContent = '♪'; }
      else { startMusic(); }
    }

    var autoScrolling = false, scrollPos = 0, lastT = 0, rafId = 0;
    function scrollStep(now) {
      if (!autoScrolling) return;
      var dt = Math.min((now - lastT) / 1000, 0.1); lastT = now;
      var el = document.scrollingElement || document.documentElement;
      var maxS = Math.max(0, el.scrollHeight - window.innerHeight);
      if (scrollPos < maxS - 1) {
        scrollPos = Math.min(maxS, scrollPos + 46 * dt);
        el.scrollTop = scrollPos;
        rafId = requestAnimationFrame(scrollStep);
      } else { stopScroll(); }
    }
    function startScroll() {
      var el = document.scrollingElement || document.documentElement;
      scrollPos = el.scrollTop || 0; autoScrolling = true; lastT = performance.now();
      document.getElementById('btn-scroll').textContent = '❚❚';
      rafId = requestAnimationFrame(scrollStep);
    }
    function stopScroll() {
      autoScrolling = false; cancelAnimationFrame(rafId);
      document.getElementById('btn-scroll').textContent = '↓';
    }
    function toggleScroll() { if (autoScrolling) stopScroll(); else startScroll(); }
    window.addEventListener('wheel', stopScroll, { passive: true });
    window.addEventListener('touchmove', stopScroll, { passive: true });

    function openInvite() {
      var c = document.getElementById('curtain');
      if (c.classList.contains('opening')) return;
      c.classList.add('opening');
      startMusic();
      setTimeout(function() {
        c.classList.add('hidden');
        document.getElementById('btn-music').style.display = 'flex';
        document.getElementById('btn-scroll').style.display = 'flex';
        setTimeout(startScroll, 500);
      }, 1050);
    }

    var targetTime = new Date('${data.targetIsoDate}').getTime();
    setInterval(function() {
      var diff = Math.max(0, targetTime - Date.now());
      document.getElementById('cd-d').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
      document.getElementById('cd-h').textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
      document.getElementById('cd-m').textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
      document.getElementById('cd-s').textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
    }, 1000);
  </script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = 'Ahmed-Sara-Wedding-Invitation.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
}
