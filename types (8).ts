<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Privacy Policy — HelpBridge</title>
  <meta name="description" content="HelpBridge Privacy Policy — how we collect, use, and protect your information." />
  <link rel="icon" href="assets/logo-white.png" type="image/png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --primary:      #0BC87A;
      --primary-dark: #09A868;
      --surface:      #07111C;
      --surface-2:    #0C1D2C;
      --glass-border: rgba(255,255,255,0.08);
      --text-on-dark: #EBF4FF;
      --text-sub:     rgba(235,244,255,0.55);
      --text-dim:     rgba(235,244,255,0.3);
      --text:         #0D1924;
      --subtext:      #4E5C6B;
      --border:       #E4E9EE;
      --screen:       #F1F5F8;
      --white:        #FFFFFF;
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
      background: rgba(7,17,28,0.92);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--glass-border);
    }
    .nav-brand { display: flex; align-items: center; gap: 10px; text-decoration: none; }
    .nav-brand img { width: 30px; height: 30px; object-fit: contain; }
    .nav-name { color: var(--white); font-size: 17px; font-weight: 800; letter-spacing: -0.4px; }
    .nav-back {
      display: inline-flex; align-items: center; gap: 6px;
      color: var(--text-sub); font-size: 13.5px; font-weight: 500;
      text-decoration: none; transition: color 0.15s;
    }
    .nav-back:hover { color: var(--text-on-dark); }
    @media (max-width: 600px) { nav { padding: 0 20px; } }

    /* ─── PAGE ─── */
    .page-wrap {
      max-width: 760px; margin: 0 auto;
      padding: 108px 28px 80px;
    }

    .page-header {
      border-bottom: 1.5px solid var(--border);
      padding-bottom: 32px; margin-bottom: 48px;
    }
    .page-tag {
      display: inline-block;
      font-size: 11px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase;
      color: var(--primary-dark); background: rgba(11,200,122,0.1);
      padding: 5px 14px; border-radius: 50px; margin-bottom: 16px;
    }
    .page-title {
      font-size: clamp(32px, 5vw, 48px); font-weight: 900;
      letter-spacing: -1.5px; line-height: 1.05; color: var(--text);
      margin-bottom: 14px;
    }
    .page-meta { font-size: 14px; color: var(--subtext); }
    .page-meta strong { color: var(--text); font-weight: 600; }

    /* ─── TOC ─── */
    .toc {
      background: var(--screen);
      border: 1.5px solid var(--border);
      border-radius: 16px; padding: 24px 28px;
      margin-bottom: 56px;
    }
    .toc-title { font-size: 13px; font-weight: 800; color: var(--text); margin-bottom: 14px; text-transform: uppercase; letter-spacing: 0.5px; }
    .toc ol { list-style: none; counter-reset: toc-counter; padding: 0; }
    .toc ol li { counter-increment: toc-counter; margin-bottom: 8px; }
    .toc ol li::before {
      content: counter(toc-counter) ". ";
      color: var(--primary-dark); font-weight: 700; font-size: 13px;
    }
    .toc ol li a {
      color: var(--subtext); font-size: 14px; font-weight: 500;
      text-decoration: none; transition: color 0.15s;
    }
    .toc ol li a:hover { color: var(--primary-dark); }

    /* ─── CONTENT ─── */
    .policy-section {
      margin-bottom: 52px;
      scroll-margin-top: 80px;
    }
    .section-num {
      font-size: 11px; font-weight: 800; color: var(--primary-dark);
      text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 8px;
    }
    h2.section-title {
      font-size: 22px; font-weight: 800; color: var(--text);
      letter-spacing: -0.5px; margin-bottom: 16px;
    }
    p { font-size: 15.5px; color: var(--subtext); line-height: 1.75; margin-bottom: 14px; }
    p:last-child { margin-bottom: 0; }
    ul, ol { padding-left: 22px; margin-bottom: 14px; }
    ul li, ol li {
      font-size: 15.5px; color: var(--subtext); line-height: 1.75; margin-bottom: 6px;
    }
    strong { color: var(--text); font-weight: 700; }
    a { color: var(--primary-dark); text-decoration: none; }
    a:hover { text-decoration: underline; }

    .highlight-box {
      background: rgba(11,200,122,0.07);
      border: 1px solid rgba(11,200,122,0.2);
      border-radius: 12px; padding: 18px 22px;
      margin-bottom: 14px;
    }
    .highlight-box p { color: var(--text); font-size: 14.5px; margin-bottom: 0; }

    /* ─── FOOTER ─── */
    footer {
      background: var(--surface);
      border-top: 1px solid var(--glass-border);
      padding: 32px 44px;
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;
    }
    .footer-left { display: flex; align-items: center; gap: 12px; }
    .footer-left img { width: 28px; height: 28px; object-fit: contain; }
    .footer-brand-name { color: var(--text-on-dark); font-size: 14px; font-weight: 800; }
    .footer-copy { color: var(--text-dim); font-size: 12px; margin-top: 1px; }
    .footer-links { display: flex; align-items: center; gap: 20px; }
    .footer-links a {
      color: var(--text-sub); font-size: 13px; font-weight: 500;
      text-decoration: none; transition: color 0.15s;
    }
    .footer-links a:hover { color: var(--text-on-dark); }
    @media (max-width: 600px) {
      footer { padding: 28px 20px; justify-content: center; text-align: center; }
      .footer-left { flex-direction: column; }
      .page-wrap { padding: 90px 20px 60px; }
    }
  </style>
</head>
<body>

<!-- NAV -->
<nav>
  <a class="nav-brand" href="index.html">
    <img src="assets/logo.png" alt="HelpBridge" />
    <span class="nav-name">HelpBridge</span>
  </a>
  <a class="nav-back" href="index.html">
    ← Back to Home
  </a>
</nav>

<!-- CONTENT -->
<div class="page-wrap">

  <div class="page-header">
    <span class="page-tag">Legal</span>
    <h1 class="page-title">Privacy Policy</h1>
    <p class="page-meta">
      <strong>Effective date:</strong> 29 June 2025 &nbsp;·&nbsp;
      <strong>Last updated:</strong> 29 June 2025
    </p>
  </div>

  <!-- Table of contents -->
  <div class="toc">
    <div class="toc-title">Contents</div>
    <ol>
      <li><a href="#s1">About this policy</a></li>
      <li><a href="#s2">Information we collect</a></li>
      <li><a href="#s3">How we use your information</a></li>
      <li><a href="#s4">Information sharing and disclosure</a></li>
      <li><a href="#s5">Third-party services</a></li>
      <li><a href="#s6">Data storage and security</a></li>
      <li><a href="#s7">Data retention</a></li>
      <li><a href="#s8">Your rights</a></li>
      <li><a href="#s9">Push notifications and location</a></li>
      <li><a href="#s10">Children's privacy</a></li>
      <li><a href="#s11">Changes to this policy</a></li>
      <li><a href="#s12">Grievance officer</a></li>
      <li><a href="#s13">Contact us</a></li>
    </ol>
  </div>

  <!-- Section 1 -->
  <div class="policy-section" id="s1">
    <div class="section-num">Section 1</div>
    <h2 class="section-title">About this policy</h2>
    <div class="highlight-box">
      <p>HelpBridge is a hyperlocal community platform that connects people within a neighbourhood to post tasks and discover local services. This Privacy Policy explains how we collect, use, store, and protect the personal information of users of the HelpBridge mobile application and website.</p>
    </div>
    <p>By creating an account or using the HelpBridge app, you agree to the collection and use of information as described in this policy. If you do not agree, please do not use the application.</p>
    <p>This policy applies to the HelpBridge mobile application available for Android. It is governed by the <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> of India.</p>
  </div>

  <!-- Section 2 -->
  <div class="policy-section" id="s2">
    <div class="section-num">Section 2</div>
    <h2 class="section-title">Information we collect</h2>

    <p><strong>Information you provide directly:</strong></p>
    <ul>
      <li><strong>Account information:</strong> Your name, mobile phone number, email address (optional), and profile photo (optional).</li>
      <li><strong>Location information:</strong> The city and area you set for your profile and when posting tasks. We do not continuously track your GPS location.</li>
      <li><strong>Posts and requests:</strong> The title, description, category, budget, and urgency level of tasks you post on the platform.</li>
      <li><strong>Messages:</strong> Chat messages you exchange with other community members through the in-app messaging system.</li>
      <li><strong>Ratings and reviews:</strong> Feedback you provide about other users after completing an interaction.</li>
    </ul>

    <p><strong>Information collected automatically:</strong></p>
    <ul>
      <li><strong>Device information:</strong> Device type, operating system version, and app version for diagnostics and compatibility.</li>
      <li><strong>Usage data:</strong> Actions within the app (e.g. screens viewed, features used) to improve the product. This data is aggregated and not linked to your identity.</li>
      <li><strong>Push notification token:</strong> A device token generated by Firebase Cloud Messaging to send you notifications. This is never shared with third parties.</li>
    </ul>

    <p>We do <strong>not</strong> collect payment information. Any pricing or budget amounts entered are informational only and no payment processing occurs within the app.</p>
  </div>

  <!-- Section 3 -->
  <div class="policy-section" id="s3">
    <div class="section-num">Section 3</div>
    <h2 class="section-title">How we use your information</h2>
    <p>We use the information we collect to:</p>
    <ul>
      <li>Create and manage your HelpBridge account.</li>
      <li>Display your posts to other users in your selected city or area.</li>
      <li>Enable communication between users through in-app chat.</li>
      <li>Send push notifications about responses to your posts and messages.</li>
      <li>Maintain ratings and reputation data to build community trust.</li>
      <li>Improve app features, fix bugs, and optimise performance.</li>
      <li>Prevent fraud, abuse, and violations of our community guidelines.</li>
      <li>Comply with applicable laws and legal obligations.</li>
    </ul>
    <p>We do <strong>not</strong> use your data for advertising, sell it to marketers, or build advertising profiles.</p>
  </div>

  <!-- Section 4 -->
  <div class="policy-section" id="s4">
    <div class="section-num">Section 4</div>
    <h2 class="section-title">Information sharing and disclosure</h2>
    <p>HelpBridge does not sell, rent, or trade your personal information to third parties. We share information only in the following circumstances:</p>
    <ul>
      <li><strong>With other users:</strong> Your display name, city, and any posts you create are visible to other users in your area. Your phone number and email address are never displayed publicly.</li>
      <li><strong>With service providers:</strong> We use Google Firebase (Firestore, Authentication, Cloud Messaging) to operate the platform. These services process data on our behalf under their own privacy policies.</li>
      <li><strong>Legal compliance:</strong> If required by law, court order, or government authority, we may disclose your information to the extent required.</li>
      <li><strong>Safety:</strong> If we believe disclosure is necessary to prevent imminent harm to a person's safety, we may share relevant information with appropriate authorities.</li>
    </ul>
  </div>

  <!-- Section 5 -->
  <div class="policy-section" id="s5">
    <div class="section-num">Section 5</div>
    <h2 class="section-title">Third-party services</h2>
    <p>HelpBridge uses the following third-party services that may process your personal data:</p>
    <ul>
      <li>
        <strong>Google Firebase Authentication:</strong> Handles phone number verification via OTP and email/password sign-in. Your phone number is processed by Google to send a one-time passcode.
        <br><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener">Firebase Privacy Policy →</a>
      </li>
      <li>
        <strong>Google Firestore:</strong> Our database, hosted on Google Cloud in the <strong>asia-south1 (Mumbai)</strong> region. All user data, posts, and messages are stored here.
        <br><a href="https://cloud.google.com/terms/cloud-privacy-notice" target="_blank" rel="noopener">Google Cloud Privacy Notice →</a>
      </li>
      <li>
        <strong>Firebase Cloud Messaging (FCM):</strong> Used to send push notifications to your device. FCM does not read the content of your notifications.
      </li>
    </ul>
    <p>All Firebase services are operated by Google LLC and are subject to Google's standard data processing terms, including the EU Standard Contractual Clauses where applicable.</p>
  </div>

  <!-- Section 6 -->
  <div class="policy-section" id="s6">
    <div class="section-num">Section 6</div>
    <h2 class="section-title">Data storage and security</h2>
    <p>Your data is stored on Google Firebase Firestore in the <strong>asia-south1 (Mumbai, India)</strong> region, keeping data within India as far as technically possible.</p>
    <p>We implement industry-standard security measures including:</p>
    <ul>
      <li>Firebase Security Rules to restrict data access to authorised users only.</li>
      <li>HTTPS encryption for all data in transit.</li>
      <li>Phone number OTP verification to prevent unauthorised account access.</li>
    </ul>
    <p>While we take reasonable steps to protect your information, no method of electronic storage is 100% secure. We cannot guarantee absolute security.</p>
  </div>

  <!-- Section 7 -->
  <div class="policy-section" id="s7">
    <div class="section-num">Section 7</div>
    <h2 class="section-title">Data retention</h2>
    <p>We retain your personal data for as long as your account is active. Specifically:</p>
    <ul>
      <li><strong>Account data</strong> (name, phone, city) is retained until you delete your account.</li>
      <li><strong>Posts and requests</strong> are retained until you delete them or your account is closed.</li>
      <li><strong>Chat messages</strong> are retained to maintain conversation continuity. You may delete conversations from the app.</li>
      <li><strong>Ratings and reviews</strong> may be retained in anonymised form for community trust metrics even after account deletion.</li>
    </ul>
    <p>To request deletion of your account and all associated data, contact us at <a href="mailto:anupdaskgp4@gmail.com">anupdaskgp4@gmail.com</a>. We will process deletion requests within 30 days.</p>
  </div>

  <!-- Section 8 -->
  <div class="policy-section" id="s8">
    <div class="section-num">Section 8</div>
    <h2 class="section-title">Your rights</h2>
    <p>Under the <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> of India, you have the following rights as a data principal:</p>
    <ul>
      <li><strong>Right to access:</strong> Request a copy of the personal data we hold about you.</li>
      <li><strong>Right to correction:</strong> Ask us to correct inaccurate or incomplete personal data.</li>
      <li><strong>Right to erasure:</strong> Request deletion of your personal data and account.</li>
      <li><strong>Right to grievance redressal:</strong> Raise a complaint with our Grievance Officer (see Section 12).</li>
      <li><strong>Right to withdraw consent:</strong> Withdraw consent for data processing at any time. Note that withdrawal may affect your ability to use the app.</li>
      <li><strong>Right to nominate:</strong> Nominate a person to exercise your rights in the event of your death or incapacity.</li>
    </ul>
    <p>To exercise any of these rights, please contact us at <a href="mailto:anupdaskgp4@gmail.com">anupdaskgp4@gmail.com</a>. We will respond within 30 days.</p>
  </div>

  <!-- Section 9 -->
  <div class="policy-section" id="s9">
    <div class="section-num">Section 9</div>
    <h2 class="section-title">Push notifications and location</h2>
    <p><strong>Push notifications:</strong> HelpBridge requests permission to send push notifications to alert you of responses, messages, and activity on your posts. You can disable notifications at any time through your device's settings. Disabling notifications will not affect your ability to use the app.</p>
    <p><strong>Location:</strong> HelpBridge may request access to your device location to automatically detect your city and area. This is used only to set your profile location and display relevant nearby posts. We do not continuously track or record your GPS coordinates. You can set your location manually without granting location permission.</p>
  </div>

  <!-- Section 10 -->
  <div class="policy-section" id="s10">
    <div class="section-num">Section 10</div>
    <h2 class="section-title">Children's privacy</h2>
    <p>HelpBridge is not intended for use by individuals under the age of <strong>18 years</strong>. We do not knowingly collect personal data from minors. If we become aware that a minor has created an account, we will promptly delete the account and associated data.</p>
    <p>If you believe a minor has registered on our platform, please contact us immediately at <a href="mailto:anupdaskgp4@gmail.com">anupdaskgp4@gmail.com</a>.</p>
  </div>

  <!-- Section 11 -->
  <div class="policy-section" id="s11">
    <div class="section-num">Section 11</div>
    <h2 class="section-title">Changes to this policy</h2>
    <p>We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. When we make material changes, we will:</p>
    <ul>
      <li>Update the "Last updated" date at the top of this policy.</li>
      <li>Send an in-app notification or push notification to active users.</li>
    </ul>
    <p>Continued use of the application after the effective date of any changes constitutes acceptance of the updated policy. We encourage you to review this policy periodically.</p>
  </div>

  <!-- Section 12 -->
  <div class="policy-section" id="s12">
    <div class="section-num">Section 12</div>
    <h2 class="section-title">Grievance officer</h2>
    <p>In accordance with the <strong>Information Technology Act, 2000</strong> and the <strong>Digital Personal Data Protection Act, 2023</strong>, the details of our Grievance Officer are provided below:</p>
    <div class="highlight-box">
      <p>
        <strong>Name:</strong> Anup Das<br>
        <strong>Designation:</strong> Founder, HelpBridge<br>
        <strong>Email:</strong> <a href="mailto:anupdaskgp4@gmail.com">anupdaskgp4@gmail.com</a><br>
        <strong>Response time:</strong> Within 30 days of receipt of complaint
      </p>
    </div>
    <p>You may also escalate unresolved complaints to the <strong>Data Protection Board of India</strong> once it is constituted under the DPDP Act, 2023.</p>
  </div>

  <!-- Section 13 -->
  <div class="policy-section" id="s13">
    <div class="section-num">Section 13</div>
    <h2 class="section-title">Contact us</h2>
    <p>If you have any questions, concerns, or requests regarding this Privacy Policy or the handling of your personal data, please reach out to us:</p>
    <ul>
      <li><strong>Email:</strong> <a href="mailto:anupdaskgp4@gmail.com">anupdaskgp4@gmail.com</a></li>
      <li><strong>App:</strong> HelpBridge for Android</li>
    </ul>
    <p>We are committed to addressing your concerns promptly and transparently.</p>
  </div>

</div>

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
    <a href="index.html">Home</a>
    <a href="index.html#download">Download</a>
    <a href="mailto:anupdaskgp4@gmail.com">Contact</a>
  </div>
</footer>

</body>
</html>
