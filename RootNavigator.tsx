<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HelpBridge — Your Neighbourhood, Connected</title>
  <meta name="description" content="Post tasks, discover local services, and connect with skilled people in your area — instantly and on your terms." />
  <meta property="og:title" content="HelpBridge — Your Neighbourhood, Connected" />
  <meta property="og:description" content="The hyperlocal community platform. Post tasks, get responses in minutes, build real neighbourhood connections." />
  <meta property="og:image" content="assets/logo.png" />
  <link rel="icon" href="assets/logo-white.png" type="image/png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --primary:       #0BC87A;
      --primary-dark:  #09A868;
      --primary-glow:  rgba(11,200,122,0.22);
      --primary-dim:   rgba(11,200,122,0.12);
      --surface:       #07111C;
      --surface-2:     #0C1D2C;
      --surface-3:     #112336;
      --surface-card:  rgba(255,255,255,0.045);
      --glass-border:  rgba(255,255,255,0.08);
      --text-on-dark:  #EBF4FF;
      --text-sub:      rgba(235,244,255,0.55);
      --text-dim:      rgba(235,244,255,0.3);
      --text:          #0D1924;
      --subtext:       #4E5C6B;
      --muted:         #8E9BAA;
      --border:        #E4E9EE;
      --screen:        #F1F5F8;
      --white:         #FFFFFF;
      --emergency:     #E5403C;
      --urgent:        #F07028;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      color: var(--text);
      background: var(--white);
      -webkit-font-smoothing: antialiased;
    }

    /* ─── NAV ─── */
    nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 200;
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 44px; height: 64px;
      background: rgba(7,17,28,0.82);
      backdrop-filter: blur(20px) saturate(1.4);
      -webkit-backdrop-filter: blur(20px) saturate(1.4);
      border-bottom: 1px solid var(--glass-border);
    }
    .nav-brand { display: flex; align-items: center; gap: 10px; text-decoration: none; }
    .nav-brand img { width: 30px; height: 30px; object-fit: contain; }
    .nav-name { color: var(--white); font-size: 17px; font-weight: 800; letter-spacing: -0.4px; }
    .nav-links { display: flex; align-items: center; gap: 28px; }
    .nav-links a {
      color: var(--text-sub); font-size: 14px; font-weight: 500;
      text-decoration: none; transition: color 0.15s;
    }
    .nav-links a:hover { color: var(--text-on-dark); }
    .nav-cta {
      display: inline-flex; align-items: center; gap: 8px;
      background: var(--primary); color: #000;
      font-size: 13.5px; font-weight: 700;
      padding: 8px 20px; border-radius: 50px;
      text-decoration: none; white-space: nowrap;
      transition: background 0.15s, transform 0.15s;
    }
    .nav-cta:hover { background: #0FE88A; transform: translateY(-1px); }
    .nav-cta svg { width: 15px; height: 15px; }
    @media (max-width: 640px) {
      nav { padding: 0 16px; }
      .nav-links { display: none; }
      .nav-cta { font-size: 12px; padding: 7px 14px; gap: 6px; }
      .nav-cta svg { display: none; }
    }

    /* ─── HERO ─── */
    .hero {
      min-height: 100vh;
      background: var(--surface);
      display: flex; align-items: center; justify-content: center;
      text-align: center;
      padding: 120px 24px 80px;
      position: relative; overflow: hidden;
    }
    .hero-glow-1 {
      position: absolute; width: 700px; height: 700px; border-radius: 50%;
      background: radial-gradient(circle, rgba(11,200,122,0.13) 0%, transparent 65%);
      top: -200px; left: 50%; transform: translateX(-50%);
      pointer-events: none;
    }
    .hero-glow-2 {
      position: absolute; width: 500px; height: 500px; border-radius: 50%;
      background: radial-gradient(circle, rgba(30,100,255,0.07) 0%, transparent 65%);
      bottom: 0; right: -100px;
      pointer-events: none;
    }
    .hero-inner { position: relative; z-index: 1; max-width: 860px; }

    .hero-eyebrow {
      display: inline-flex; align-items: center; gap: 8px;
      border: 1px solid rgba(11,200,122,0.3);
      background: rgba(11,200,122,0.08);
      color: var(--primary); font-size: 12px; font-weight: 700;
      letter-spacing: 0.5px; text-transform: uppercase;
      padding: 6px 14px; border-radius: 50px; margin-bottom: 32px;
    }
    .hero-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--primary); animation: blink 2s infinite; }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.35} }

    .hero h1 {
      font-size: clamp(42px, 7vw, 80px);
      font-weight: 900; letter-spacing: -3px; line-height: 1.0;
      color: var(--text-on-dark);
      margin-bottom: 24px;
    }
    .hero h1 .accent { color: var(--primary); }

    .hero-sub {
      font-size: clamp(16px, 2.2vw, 19px); font-weight: 400; line-height: 1.7;
      color: var(--text-sub); max-width: 560px; margin: 0 auto 44px;
    }

    .hero-actions { display: flex; align-items: center; justify-content: center; gap: 12px; flex-wrap: wrap; }
    .btn-dl {
      display: inline-flex; align-items: center; gap: 10px;
      background: var(--primary); color: #000;
      font-size: 15px; font-weight: 800;
      padding: 14px 30px; border-radius: 50px;
      text-decoration: none;
      box-shadow: 0 0 32px var(--primary-glow);
      transition: background 0.15s, transform 0.15s, box-shadow 0.15s;
    }
    .btn-dl:hover { background: #0FE88A; transform: translateY(-2px); box-shadow: 0 0 48px rgba(11,200,122,0.35); }
    .btn-dl svg { width: 18px; height: 18px; }
    .btn-outline {
      display: inline-flex; align-items: center; gap: 8px;
      color: var(--text-sub); font-size: 15px; font-weight: 600;
      padding: 14px 26px; border-radius: 50px;
      border: 1px solid var(--glass-border);
      text-decoration: none;
      transition: border-color 0.15s, color 0.15s, transform 0.15s;
    }
    .btn-outline:hover { border-color: rgba(255,255,255,0.22); color: var(--text-on-dark); transform: translateY(-2px); }

    /* ─── PHONE MOCKUP ─── */
    .phone-wrap {
      position: relative; display: inline-block;
      margin-top: 64px;
    }
    .phone {
      width: 240px; height: 500px;
      background: #090F18;
      border-radius: 42px;
      border: 2px solid rgba(255,255,255,0.1);
      box-shadow:
        0 60px 120px rgba(0,0,0,0.6),
        0 0 0 1px rgba(255,255,255,0.04),
        inset 0 1px 0 rgba(255,255,255,0.1);
      position: relative; overflow: hidden;
    }
    .phone-island {
      width: 90px; height: 24px;
      background: #090F18;
      border-radius: 0 0 14px 14px;
      position: absolute; top: 0; left: 50%; transform: translateX(-50%);
      z-index: 10;
    }
    .phone-screen {
      position: absolute; inset: 5px 4px 4px;
      background: #F2F5F9;
      border-radius: 38px;
      overflow: hidden;
      display: flex; flex-direction: column;
    }
    .ps-head {
      background: linear-gradient(160deg, #071A28 0%, #0D3528 100%);
      padding: 36px 14px 14px;
    }
    .ps-head-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .ps-loc { display: flex; align-items: center; gap: 4px; }
    .ps-loc-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--primary); }
    .ps-loc-text { color: rgba(255,255,255,0.7); font-size: 9.5px; font-weight: 600; letter-spacing: 0.3px; }
    .ps-avatar {
      width: 26px; height: 26px; border-radius: 50%;
      background: linear-gradient(135deg, #0BC87A, #0A6644);
      display: flex; align-items: center; justify-content: center;
      color: #fff; font-size: 10px; font-weight: 800;
    }
    .ps-greeting { color: #fff; font-size: 13.5px; font-weight: 800; letter-spacing: -0.3px; }
    .ps-tagline { color: rgba(255,255,255,0.45); font-size: 9px; margin-top: 2px; }
    .ps-search {
      display: flex; align-items: center; gap: 7px;
      background: rgba(255,255,255,0.1);
      border-radius: 10px; padding: 7px 10px; margin-top: 10px;
    }
    .ps-search-dot { width: 10px; height: 10px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,0.3); }
    .ps-search-text { color: rgba(255,255,255,0.3); font-size: 9px; }

    .ps-chips { display: flex; gap: 5px; padding: 9px 10px 5px; overflow: hidden; background: #fff; }
    .ps-chip {
      font-size: 8.5px; font-weight: 700; padding: 3.5px 9px; border-radius: 50px;
      white-space: nowrap;
    }
    .ps-chip.on  { background: #071A28; color: #fff; }
    .ps-chip.off { background: #F1F5F9; color: #5E6B79; border: 1px solid #E4E9EE; }

    .ps-cards { flex: 1; padding: 5px 10px; display: flex; flex-direction: column; gap: 6px; overflow: hidden; background: #F2F5F9; }
    .ps-card {
      background: #fff; border-radius: 12px;
      padding: 9px 10px 8px;
      border: 1px solid rgba(0,0,0,0.05);
    }
    .ps-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 5px; }
    .ps-card-title { font-size: 9.5px; font-weight: 800; color: #0D1924; line-height: 1.35; flex: 1; }
    .ps-pill {
      font-size: 7.5px; font-weight: 700; padding: 2px 6px; border-radius: 50px; flex-shrink: 0;
      white-space: nowrap;
    }
    .ps-pill.em  { background: #FBE4E3; color: #C73532; }
    .ps-pill.ok  { background: #E0F8EE; color: #0A7A4B; }
    .ps-pill.urg { background: #FDEEE2; color: #C45A1A; }
    .ps-meta { font-size: 8px; color: #8E9BAA; margin-top: 5px; display: flex; align-items: center; gap: 4px; }
    .ps-meta-sep { width: 3px; height: 3px; border-radius: 50%; background: #D0D7DF; }

    /* floating notification */
    .phone-notif {
      position: absolute; right: -130px; top: 100px;
      background: rgba(12,29,44,0.9);
      backdrop-filter: blur(12px);
      border: 1px solid var(--glass-border);
      border-radius: 14px; padding: 10px 14px;
      width: 150px;
      animation: floatIn 0.6s 0.4s both;
    }
    .phone-notif-2 {
      position: absolute; left: -140px; top: 260px;
      background: rgba(12,29,44,0.9);
      backdrop-filter: blur(12px);
      border: 1px solid var(--glass-border);
      border-radius: 14px; padding: 10px 14px;
      width: 160px;
      animation: floatIn 0.6s 0.7s both;
    }
    @keyframes floatIn { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
    .notif-icon { font-size: 18px; margin-bottom: 5px; }
    .notif-label { color: var(--text-dim); font-size: 9px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; }
    .notif-value { color: var(--text-on-dark); font-size: 13px; font-weight: 800; margin-top: 1px; }

    .hero-stats {
      display: flex; align-items: center; justify-content: center;
      gap: 40px; flex-wrap: wrap; margin-top: 56px;
    }
    .stat { text-align: center; }
    .stat-n { font-size: 30px; font-weight: 900; color: var(--text-on-dark); letter-spacing: -1px; }
    .stat-n span { color: var(--primary); }
    .stat-l { font-size: 11px; font-weight: 600; color: var(--text-dim); letter-spacing: 0.4px; text-transform: uppercase; margin-top: 4px; }
    .stat-sep { width: 1px; height: 40px; background: var(--glass-border); }

    /* ─── TRUST STRIP ─── */
    .trust {
      background: var(--surface-2);
      border-top: 1px solid var(--glass-border);
      border-bottom: 1px solid var(--glass-border);
      padding: 20px 40px;
      display: flex; align-items: center; justify-content: center; gap: 40px; flex-wrap: wrap;
    }
    .trust-item { display: flex; align-items: center; gap: 8px; }
    .trust-icon { width: 18px; height: 18px; }
    .trust-text { color: var(--text-dim); font-size: 12px; font-weight: 600; letter-spacing: 0.3px; }

    /* ─── SECTION COMMON ─── */
    section { padding: 100px 24px; }
    .section-tag {
      display: inline-block;
      font-size: 11px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase;
      color: var(--primary); background: var(--primary-dim);
      padding: 5px 14px; border-radius: 50px; margin-bottom: 18px;
    }
    .section-tag.light { color: var(--primary-dark); background: rgba(11,200,122,0.1); }
    h2.section-h {
      font-size: clamp(30px, 4.5vw, 52px); font-weight: 900;
      letter-spacing: -1.5px; line-height: 1.08;
    }
    .section-sub { font-size: 17px; color: var(--subtext); line-height: 1.72; max-width: 520px; margin-top: 14px; }
    .center { text-align: center; }
    .center .section-sub { margin-left: auto; margin-right: auto; }

    /* ─── FEATURES ─── */
    .features { background: var(--surface); }
    .features .section-h { color: var(--text-on-dark); }
    .features .section-sub { color: var(--text-sub); }
    .feat-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 16px; max-width: 1080px; margin: 60px auto 0;
    }
    .feat-card {
      background: var(--surface-card);
      border: 1px solid var(--glass-border);
      border-radius: 20px; padding: 28px 26px;
      transition: background 0.2s, border-color 0.2s, transform 0.2s;
    }
    .feat-card:hover {
      background: rgba(255,255,255,0.07);
      border-color: rgba(255,255,255,0.13);
      transform: translateY(-3px);
    }
    .feat-icon-wrap {
      width: 48px; height: 48px; border-radius: 14px;
      display: flex; align-items: center; justify-content: center;
      font-size: 22px; margin-bottom: 18px;
    }
    .feat-card-title { font-size: 16px; font-weight: 800; color: var(--text-on-dark); margin-bottom: 8px; }
    .feat-card-desc  { font-size: 14px; color: var(--text-sub); line-height: 1.68; }

    /* ─── HOW IT WORKS ─── */
    .how { background: var(--white); }
    .how-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 24px; max-width: 1000px; margin: 60px auto 0;
    }
    .how-card {
      background: var(--screen); border-radius: 20px;
      padding: 32px 28px;
      border: 1.5px solid var(--border);
      position: relative; overflow: hidden;
    }
    .how-num {
      font-size: 72px; font-weight: 900; letter-spacing: -4px;
      color: #E8EDF2;
      position: absolute; top: 16px; right: 20px;
      line-height: 1;
    }
    .how-step-label {
      font-size: 11px; font-weight: 800; letter-spacing: 0.8px; text-transform: uppercase;
      color: var(--primary-dark); margin-bottom: 14px;
    }
    .how-step-title { font-size: 20px; font-weight: 900; color: var(--text); margin-bottom: 10px; letter-spacing: -0.5px; }
    .how-step-desc  { font-size: 14.5px; color: var(--subtext); line-height: 1.65; }

    /* ─── CATEGORIES ─── */
    .categories { background: var(--surface); }
    .categories .section-h { color: var(--text-on-dark); }
    .categories .section-sub { color: var(--text-sub); }
    .cats-grid {
      display: flex; flex-wrap: wrap; gap: 10px; justify-content: center;
      max-width: 860px; margin: 48px auto 0;
    }
    .cat-pill {
      display: inline-flex; align-items: center; gap: 7px;
      background: var(--surface-card);
      border: 1px solid var(--glass-border);
      color: var(--text-sub); font-size: 13.5px; font-weight: 600;
      padding: 8px 16px; border-radius: 50px;
      transition: border-color 0.15s, background 0.15s, color 0.15s;
    }
    .cat-pill:hover {
      border-color: rgba(11,200,122,0.5);
      background: rgba(11,200,122,0.1);
      color: var(--primary);
    }

    /* ─── DOWNLOAD ─── */
    .download {
      background: var(--surface-2);
      border-top: 1px solid var(--glass-border);
      text-align: center; position: relative; overflow: hidden;
    }
    .download-glow {
      position: absolute; width: 600px; height: 400px; border-radius: 50%;
      background: radial-gradient(circle, rgba(11,200,122,0.14) 0%, transparent 65%);
      top: -100px; left: 50%; transform: translateX(-50%);
      pointer-events: none;
    }
    .download .section-h { color: var(--text-on-dark); position: relative; }
    .download .section-sub { color: var(--text-sub); position: relative; margin: 14px auto 48px; }
    .dl-card {
      display: inline-flex; align-items: center; gap: 16px;
      background: var(--white); border-radius: 18px;
      padding: 18px 32px;
      text-decoration: none;
      box-shadow: 0 8px 40px rgba(0,0,0,0.25);
      transition: transform 0.2s, box-shadow 0.2s;
      position: relative;
    }
    .dl-card:hover { transform: translateY(-4px); box-shadow: 0 20px 60px rgba(0,0,0,0.35); }
    .dl-android-icon {
      width: 44px; height: 44px;
      background: linear-gradient(135deg, #3DDB85, #0E9F6E);
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
    }
    .dl-android-icon svg { width: 24px; height: 24px; fill: #fff; }
    .dl-card-label { text-align: left; }
    .dl-card-sup  { font-size: 11px; font-weight: 500; color: var(--muted); }
    .dl-card-main { font-size: 16px; font-weight: 800; color: var(--text); margin-top: 1px; }
    .dl-note {
      margin-top: 20px; font-size: 12px; color: var(--text-dim);
      display: flex; align-items: center; justify-content: center; gap: 6px;
    }
    .dl-note svg { width: 13px; height: 13px; flex-shrink: 0; }

    /* ─── FOOTER ─── */
    footer {
      background: var(--surface);
      border-top: 1px solid var(--glass-border);
      padding: 40px 44px;
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px;
    }
    .footer-left { display: flex; align-items: center; gap: 12px; }
    .footer-left img { width: 32px; height: 32px; object-fit: contain; }
    .footer-brand-name { color: var(--text-on-dark); font-size: 15px; font-weight: 800; }
    .footer-copy { color: var(--text-dim); font-size: 12px; margin-top: 2px; }
    .footer-links { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }
    .footer-links a {
      color: var(--text-sub); font-size: 13px; font-weight: 500;
      text-decoration: none; transition: color 0.15s;
    }
    .footer-links a:hover { color: var(--text-on-dark); }
    @media (max-width: 600px) {
      footer { padding: 32px 20px; justify-content: center; text-align: center; }
      .footer-left { flex-direction: column; }
      .hero { padding-top: 90px; }
      .phone-notif, .phone-notif-2 { display: none; }
      .hero-stats { gap: 20px; }
      .stat-sep { display: none; }
      section { padding: 72px 20px; }
      .how-card .how-num { font-size: 56px; }
    }

    /* ─── SCROLL FADE ─── */
    .fade-up {
      opacity: 0; transform: translateY(22px);
      transition: opacity 0.55s ease, transform 0.55s ease;
    }
    .fade-up.visible { opacity: 1; transform: translateY(0); }
    .fade-up.d1 { transition-delay: 0.1s; }
    .fade-up.d2 { transition-delay: 0.2s; }
    .fade-up.d3 { transition-delay: 0.3s; }
  </style>
</head>
<body>

<!-- NAV -->
<nav>
  <a class="nav-brand" href="#">
    <img src="assets/logo.png" alt="HelpBridge" />
    <span class="nav-name">HelpBridge</span>
  </a>
  <div class="nav-links">
    <a href="#features">Features</a>
    <a href="#how">How it works</a>
    <a href="#download">Download</a>
  </div>
  <a class="nav-cta" href="#download">
    Get the App
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  </a>
</nav>

<!-- HERO -->
<section class="hero">
  <div class="hero-glow-1"></div>
  <div class="hero-glow-2"></div>
  <div class="hero-inner">
    <div class="hero-eyebrow">
      <span class="hero-dot"></span>
      Now Available for Android
    </div>

    <h1>Your neighbourhood,<br><span class="accent">connected.</span></h1>

    <p class="hero-sub">
      Post tasks, discover local services, and build real connections with people around you — fast, on your terms.
    </p>

    <div class="hero-actions">
      <a href="#download" class="btn-dl">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        Download for Android
      </a>
      <a href="#how" class="btn-outline">How it works →</a>
    </div>

    <!-- Phone mockup -->
    <div class="phone-wrap">
      <!-- Floating notifications -->
      <div class="phone-notif">
        <div class="notif-icon">⚡</div>
        <div class="notif-label">Response time</div>
        <div class="notif-value">&lt; 2 minutes</div>
      </div>
      <div class="phone-notif-2">
        <div class="notif-icon">📍</div>
        <div class="notif-label">Coverage</div>
        <div class="notif-value">50+ cities</div>
      </div>

      <div class="phone">
        <div class="phone-island"></div>
        <div class="phone-screen">
          <!-- App header -->
          <div class="ps-head">
            <div class="ps-head-top">
              <div class="ps-loc">
                <div class="ps-loc-dot"></div>
                <span class="ps-loc-text">Mumbai, Bandra</span>
              </div>
              <div class="ps-avatar">RS</div>
            </div>
            <div class="ps-greeting">Good morning 👋</div>
            <div class="ps-tagline">What does your community need?</div>
            <div class="ps-search">
              <div class="ps-search-dot"></div>
              <span class="ps-search-text">Search nearby posts…</span>
            </div>
          </div>
          <!-- Category chips -->
          <div class="ps-chips">
            <span class="ps-chip on">All</span>
            <span class="ps-chip off">Medical</span>
            <span class="ps-chip off">Tech</span>
            <span class="ps-chip off">Events</span>
          </div>
          <!-- Post cards -->
          <div class="ps-cards">
            <div class="ps-card">
              <div class="ps-card-top">
                <div class="ps-card-title">Need a private yoga instructor for weekday mornings</div>
                <span class="ps-pill ok">Open</span>
              </div>
              <div class="ps-meta">🕐 8 min ago <span class="ps-meta-sep"></span> 0.6 km</div>
            </div>
            <div class="ps-card">
              <div class="ps-card-top">
                <div class="ps-card-title">Catering for office birthday — 25 guests</div>
                <span class="ps-pill urg">Urgent</span>
              </div>
              <div class="ps-meta">🕐 15 min ago <span class="ps-meta-sep"></span> 1.2 km</div>
            </div>
            <div class="ps-card">
              <div class="ps-card-top">
                <div class="ps-card-title">Experienced Python tutor — 2 sessions/week</div>
                <span class="ps-pill ok">Open</span>
              </div>
              <div class="ps-meta">🕐 31 min ago <span class="ps-meta-sep"></span> 2.0 km</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats -->
    <div class="hero-stats">
      <div class="stat">
        <div class="stat-n">50<span>+</span></div>
        <div class="stat-l">Cities</div>
      </div>
      <div class="stat-sep"></div>
      <div class="stat">
        <div class="stat-n">22<span>+</span></div>
        <div class="stat-l">Categories</div>
      </div>
      <div class="stat-sep"></div>
      <div class="stat">
        <div class="stat-n">&lt;2<span> min</span></div>
        <div class="stat-l">Avg. first response</div>
      </div>
    </div>
  </div>
</section>

<!-- TRUST STRIP -->
<div class="trust">
  <div class="trust-item">
    <svg class="trust-icon" viewBox="0 0 24 24" fill="none" stroke="rgba(235,244,255,0.35)" stroke-width="1.8">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
    <span class="trust-text">End-to-end secure</span>
  </div>
  <div class="trust-item">
    <svg class="trust-icon" viewBox="0 0 24 24" fill="none" stroke="rgba(235,244,255,0.35)" stroke-width="1.8">
      <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
    </svg>
    <span class="trust-text">Powered by Google Firebase</span>
  </div>
  <div class="trust-item">
    <svg class="trust-icon" viewBox="0 0 24 24" fill="none" stroke="rgba(235,244,255,0.35)" stroke-width="1.8">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
    </svg>
    <span class="trust-text">Hyperlocal precision</span>
  </div>
  <div class="trust-item">
    <svg class="trust-icon" viewBox="0 0 24 24" fill="none" stroke="rgba(235,244,255,0.35)" stroke-width="1.8">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
    <span class="trust-text">Verified community profiles</span>
  </div>
</div>

<!-- FEATURES -->
<section class="features" id="features">
  <div class="center">
    <span class="section-tag">Features</span>
    <h2 class="section-h fade-up">Built for how real communities work</h2>
    <p class="section-sub fade-up d1">Everything you need to post, connect, coordinate, and get things done — right where you live.</p>
  </div>

  <div class="feat-grid">
    <div class="feat-card fade-up">
      <div class="feat-icon-wrap" style="background:rgba(11,200,122,0.12)">📍</div>
      <div class="feat-card-title">Hyperlocal matching</div>
      <div class="feat-card-desc">See posts only from your area. Your neighbourhood's activity — no noise from across the city.</div>
    </div>
    <div class="feat-card fade-up d1">
      <div class="feat-icon-wrap" style="background:rgba(240,112,40,0.12)">⚡</div>
      <div class="feat-card-title">Priority levels</div>
      <div class="feat-card-desc">Flag posts as Normal, Urgent, or Emergency. The community knows what needs attention right now.</div>
    </div>
    <div class="feat-card fade-up d2">
      <div class="feat-icon-wrap" style="background:rgba(60,130,255,0.12)">💬</div>
      <div class="feat-card-title">Private in-app chat</div>
      <div class="feat-card-desc">Coordinate details through secure messaging — no sharing of personal contact information required.</div>
    </div>
    <div class="feat-card fade-up">
      <div class="feat-icon-wrap" style="background:rgba(255,180,30,0.12)">🔔</div>
      <div class="feat-card-title">Instant notifications</div>
      <div class="feat-card-desc">Push alerts the moment someone responds to your post or sends you a message. Never miss an update.</div>
    </div>
    <div class="feat-card fade-up d1">
      <div class="feat-icon-wrap" style="background:rgba(150,80,255,0.12)">⭐</div>
      <div class="feat-card-title">Reputation system</div>
      <div class="feat-card-desc">Rate and review after every interaction. Build a trusted local profile that speaks for you.</div>
    </div>
    <div class="feat-card fade-up d2">
      <div class="feat-icon-wrap" style="background:rgba(11,200,122,0.12)">📱</div>
      <div class="feat-card-title">Seamless onboarding</div>
      <div class="feat-card-desc">Sign in with your mobile number in seconds — OTP verified, no passwords, no friction.</div>
    </div>
  </div>
</section>

<!-- HOW IT WORKS -->
<section class="how" id="how">
  <div class="center">
    <span class="section-tag light">How it works</span>
    <h2 class="section-h fade-up">Three steps to getting things done</h2>
  </div>

  <div class="how-grid">
    <div class="how-card fade-up">
      <div class="how-num">01</div>
      <div class="how-step-label">Step 1</div>
      <div class="how-step-title">Post what you need</div>
      <div class="how-step-desc">Describe the task, set a budget, choose a category and urgency level. Takes under a minute.</div>
    </div>
    <div class="how-card fade-up d1">
      <div class="how-num">02</div>
      <div class="how-step-label">Step 2</div>
      <div class="how-step-title">Review &amp; connect</div>
      <div class="how-step-desc">Nearby community members respond with quotes and messages. Chat privately to finalise details.</div>
    </div>
    <div class="how-card fade-up d2">
      <div class="how-num">03</div>
      <div class="how-step-label">Step 3</div>
      <div class="how-step-title">Get it done</div>
      <div class="how-step-desc">Meet up, complete the task, then rate the experience. Every interaction builds a stronger local community.</div>
    </div>
  </div>
</section>

<!-- CATEGORIES -->
<section class="categories" id="categories">
  <div class="center">
    <span class="section-tag">Categories</span>
    <h2 class="section-h fade-up">Every neighbourhood need, covered</h2>
    <p class="section-sub fade-up d1">From professional services to everyday tasks — if it's local, HelpBridge handles it.</p>
  </div>

  <div class="cats-grid fade-up d1">
    <span class="cat-pill">🏥 Medical</span>
    <span class="cat-pill">🚗 Transport</span>
    <span class="cat-pill">🔧 Home Repairs</span>
    <span class="cat-pill">📦 Moving &amp; Logistics</span>
    <span class="cat-pill">🛒 Grocery &amp; Errands</span>
    <span class="cat-pill">💊 Pharmacy</span>
    <span class="cat-pill">🐾 Pet Care</span>
    <span class="cat-pill">👶 Child Care</span>
    <span class="cat-pill">👵 Elder Care</span>
    <span class="cat-pill">💡 Electrical Work</span>
    <span class="cat-pill">🚰 Plumbing</span>
    <span class="cat-pill">🍳 Catering &amp; Cooking</span>
    <span class="cat-pill">🧹 Cleaning</span>
    <span class="cat-pill">💻 Tech Support</span>
    <span class="cat-pill">📚 Tutoring &amp; Classes</span>
    <span class="cat-pill">🏠 Accommodation</span>
    <span class="cat-pill">🌿 Gardening</span>
    <span class="cat-pill">🎨 Creative Services</span>
    <span class="cat-pill">🎉 Events &amp; Parties</span>
    <span class="cat-pill">💪 Fitness &amp; Wellness</span>
    <span class="cat-pill">📋 Admin &amp; Office Help</span>
    <span class="cat-pill">🆘 Other</span>
  </div>
</section>

<!-- DOWNLOAD -->
<section class="download" id="download">
  <div class="download-glow"></div>
  <span class="section-tag" style="position:relative">Get the App</span>
  <h2 class="section-h">Ready to connect with<br>your community?</h2>
  <p class="section-sub">Join thousands of residents already using HelpBridge across India.</p>

  <a href="HelpBridge.apk" class="dl-card" download="HelpBridge.apk">
    <div class="dl-android-icon">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.523 15.34c-.46 0-.834.375-.834.835s.374.835.834.835a.836.836 0 0 0 .834-.835.836.836 0 0 0-.834-.835m-11.046 0a.836.836 0 0 0-.834.835c0 .46.374.835.834.835s.834-.375.834-.835a.836.836 0 0 0-.834-.835m11.4-9.836.998-1.83a.208.208 0 0 0-.076-.284.208.208 0 0 0-.284.077l-1.01 1.852a6.31 6.31 0 0 0-2.506-.513 6.31 6.31 0 0 0-2.506.513L11.483 3.467a.208.208 0 0 0-.284-.077.208.208 0 0 0-.076.284l.998 1.83C10.022 6.56 8.903 8.213 8.75 10.17h6.5c-.153-1.957-1.272-3.61-3.373-4.666"/>
      </svg>
    </div>
    <div class="dl-card-label">
      <div class="dl-card-sup">Download for</div>
      <div class="dl-card-main">Android (APK)</div>
    </div>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0D1924" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  </a>

  <p class="dl-note">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
    Enable "Install from unknown sources" in Android settings before installing.
  </p>
</section>

<!-- FOOTER -->
<footer>
  <div class="footer-left">
    <img src="assets/logo.png" alt="HelpBridge" />
    <div>
      <div class="footer-brand-name">HelpBridge</div>
      <div class="footer-copy">© 2025 HelpBridge. All rights reserved.</div>
    </div>
  </div>
  <div class="footer-links">
    <a href="#features">Features</a>
    <a href="#how">How it works</a>
    <a href="#download">Download</a>
    <a href="privacy.html">Privacy Policy</a>
    <a href="mailto:anupdaskgp4@gmail.com">Contact</a>
  </div>
</footer>

<script>
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-up').forEach(el => io.observe(el));
</script>
</body>
</html>
