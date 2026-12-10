import { useState } from "react";
import "./sections.css";

function Check() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="tick">
      <path d="m5 12.5 4.2 4.2L19 7" />
    </svg>
  );
}

function Glyph({ name }) {
  const paths = {
    shield: <path d="M12 3 4.5 6v5.6c0 4.4 3.1 8.2 7.5 9.4 4.4-1.2 7.5-5 7.5-9.4V6L12 3Z" />,
    block: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m6 6 12 12" />
      </>
    ),
    flag: <path d="M5 21V4m0 0h11l-2 4 2 4H5" />,
    badge: (
      <>
        <path d="M12 3 4.5 6v5.6c0 4.4 3.1 8.2 7.5 9.4 4.4-1.2 7.5-5 7.5-9.4V6L12 3Z" />
        <path d="m8.8 12.2 2.2 2.2 4.4-4.6" />
      </>
    ),
    star: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" />,
    lock: (
      <>
        <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
        <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
      </>
    ),
    mic: (
      <>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
      </>
    ),
    video: (
      <>
        <rect x="3" y="6" width="13" height="12" rx="3" />
        <path d="m16 10.5 5-3v9l-5-3" />
      </>
    ),
    wallet: (
      <>
        <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v4" />
        <rect x="4" y="7.5" width="16" height="12" rx="2.5" />
        <path d="M16 13.5h.01" />
      </>
    ),
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="glyph">
      {paths[name]}
    </svg>
  );
}

export function PricingSection({ webAppUrl }) {
  return (
    <section className="section pricing-section" id="pricing">
      <div className="container">
        <div className="section-intro">
          <p className="eyebrow"><span className="eyebrow__line" /> SIMPLE PRICING</p>
          <h2>Pay only for the time <span>you talk.</span></h2>
          <p>
            Top up your wallet once and use it for any call. No subscription, no monthly fee —
            calls are charged per minute in hearts, and your balance is shown before every call.
          </p>
        </div>
        <div className="price-grid">
          <article className="price-card">
            <span className="price-card__icon"><Glyph name="mic" /></span>
            <h3>Audio call</h3>
            <p className="price-card__rate"><strong>2</strong> hearts <small>/ minute</small></p>
            <ul>
              <li><Check /> Clear voice calls from anywhere</li>
              <li><Check /> Great when you just want to talk</li>
            </ul>
          </article>
          <article className="price-card price-card--featured">
            <span className="price-card__badge">Face to face</span>
            <span className="price-card__icon"><Glyph name="video" /></span>
            <h3>Video call</h3>
            <p className="price-card__rate"><strong>4</strong> hearts <small>/ minute</small></p>
            <ul>
              <li><Check /> See each other while you talk</li>
              <li><Check /> Switch the camera on when you’re ready</li>
            </ul>
          </article>
          <article className="price-card price-card--wallet">
            <span className="price-card__icon"><Glyph name="wallet" /></span>
            <h3>Your wallet</h3>
            <p className="price-card__lead">Buy coin packs in the app with secure online payment.</p>
            <ul>
              <li><Check /> 1 heart = 10 coins</li>
              <li><Check /> Special offers appear in your wallet</li>
              <li><Check /> Your balance is always visible</li>
            </ul>
            <a className="text-link" href={webAppUrl} target="_blank" rel="noreferrer">See coin packs →</a>
          </article>
        </div>
        <p className="fine-print">Rates shown in the app at the time of your call apply.</p>
      </div>
    </section>
  );
}

export function SafetySection() {
  const items = [
    { icon: "shield", title: "Adults only", text: "Aasai Talk is for people aged 18 and over." },
    { icon: "block", title: "Block anyone", text: "Block a person at any time — even during a call — and they can’t reach you again." },
    { icon: "flag", title: "Report and we review", text: "Reports go to our team, who review them and take action on accounts." },
    { icon: "lock", title: "Your details stay private", text: "Your phone number isn’t shown to other people. Payout details are kept private." },
    { icon: "badge", title: "Verified Hosts", text: "Every Host’s ID and profile photo are checked by our team before they can take calls." },
    { icon: "star", title: "Rate every call", text: "After a call you can rate it and tell us what went wrong. Ratings help everyone find great Hosts." },
  ];
  return (
    <section className="section safety-section" id="safety">
      <div className="container safety-grid">
        <div className="section-intro section-intro--left">
          <p className="eyebrow"><span className="eyebrow__line" /> SAFETY FIRST</p>
          <h2>Friendly conversations,<br /><span>on your terms.</span></h2>
          <p>You decide who you talk to and for how long. If anything feels wrong, you can leave, block, or report in a tap.</p>
        </div>
        <div className="safety-list">
          {items.map((item) => (
            <article key={item.title} className="safety-item">
              <span className="safety-item__icon"><Glyph name={item.icon} /></span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HostSection({ webAppUrl }) {
  return (
    <section className="section host-section" id="become-a-host">
      <div className="container host-card">
        <div>
          <p className="eyebrow eyebrow--light"><span className="eyebrow__line" /> BECOME A HOST</p>
          <h2>Love to talk?<br /><span>Earn from your calls.</span></h2>
          <p className="host-card__body">
            Hosts earn ₹5 for every minute of an audio call and ₹10 for every minute of a video call,
            choose when they’re available, and withdraw their earnings to their own bank account or UPI ID.
          </p>
          <a className="button button--light" href={webAppUrl} target="_blank" rel="noreferrer">
            Apply in the app <span aria-hidden="true">→</span>
          </a>
        </div>
        <ol className="host-steps">
          <li><b>Apply</b><span>Send your Host application from the app with your photo, Aadhaar and PAN. Our team reviews it and verifies your ID.</span></li>
          <li><b>Go online</b><span>Switch on audio or video calls whenever you’re free to talk, and set your usual hours so members know when to find you.</span></li>
          <li><b>Withdraw</b><span>Track your earnings and withdraw from ₹100 to a verified bank account or UPI ID.</span></li>
        </ol>
      </div>
    </section>
  );
}

export function InstallSteps() {
  return (
    <div className="install-steps">
      <p className="install-steps__title">Installing on Android</p>
      <ol>
        <li>Tap <b>Download app for Android</b>. When it finishes, tap the downloaded file to install.</li>
        <li>If asked, allow your browser to <b>install unknown apps</b>.</li>
        <li>Open Aasai Talk, sign in with your mobile number, and allow notifications so you never miss a call.</li>
      </ol>
      <p className="install-steps__tip">
        <b>Android says the app is unsafe or blocked?</b> Android shows this for any app that isn’t from the Play Store.
        Tap <b>More details</b>, then <b>Install anyway</b>.
      </p>
      <p className="install-steps__tip">
        <b>Updating?</b> Download the new version and install it over the old one. Your account, coins and earnings stay as they are.
        The app also tells you when a new version is ready.
      </p>
      <p className="install-steps__tip">
        <b>Phone says “App not installed”?</b> Uninstall the Aasai Talk app that’s already on your phone, then open the
        downloaded file again. Your account, coins and earnings are safe, and you get them back when you sign in. Also check
        that you have at least 1 GB of free space.
      </p>
    </div>
  );
}

const FAQS = [
  ["Is Aasai Talk free to join?", "Yes. Creating an account and browsing profiles is free. You only use hearts when you’re on an audio or video call."],
  ["How much does a call cost?", "Audio calls use 2 hearts a minute and video calls use 4 hearts a minute. One heart is 10 coins, and you can buy coin packs in the app."],
  ["Can I use it on iPhone or iPad?", "Yes. Open the web app in Safari — it works in the browser, and you can add it to your home screen. The Android app is only for Android phones."],
  ["Who can use Aasai Talk?", "Aasai Talk is only for adults aged 18 and over."],
  ["What if someone makes me uncomfortable?", "End the call, block the person, and report them from their profile or the call screen. Our team reviews every report."],
  ["Are Hosts verified?", "Yes. Before a Host can take calls, our team checks their ID (Aadhaar and PAN) and reviews their profile photo."],
  ["What if a call drops or goes wrong?", "Calls are charged for each minute as it starts. If a call dropped or something went wrong, contact Help & support in the app. Our team checks the call and can return the coins to your wallet."],
  ["Can I get a message when a Host comes online?", "Yes. Open the Host’s profile and tap Notify me when online. We’ll send you a notification when they’re available, at most once every few hours."],
  ["Is the Android app safe to install?", "Yes. It’s the official Aasai Talk app. Android warns about any app that isn’t from the Play Store. Each release on GitHub lists the file’s SHA-256 checksum, so you can check the download is genuine."],
  ["How do Hosts get paid?", "Hosts earn ₹5 a minute on audio calls and ₹10 a minute on video calls. They can withdraw from ₹100 to a bank account or UPI ID that has been verified."],
  ["How do I delete my account?", "You can ask to delete your account from Settings in the app. You’ll have a short window to change your mind before it is removed."],
];

export function FaqSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-grid">
        <div className="section-intro section-intro--left">
          <p className="eyebrow"><span className="eyebrow__line" /> QUESTIONS</p>
          <h2>Good to <span>know.</span></h2>
          <p>Quick answers to what people ask most. Still curious? Reach our team from Help & support in the app.</p>
        </div>
        <div className="faq-list">
          {FAQS.map(([q, a], i) => (
            <div key={q} className={open === i ? "faq-item is-open" : "faq-item"}>
              <h3>
                <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                  {q}
                  <span className="faq-item__sign" aria-hidden="true" />
                </button>
              </h3>
              <div id={`faq-${i}`} className="faq-item__answer" role="region" hidden={open !== i}>
                <p>{a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};

export function MobileCta({ webAppUrl, apkUrl }) {
  return (
    <div className="mobile-cta">
      <a className="button button--primary" href={webAppUrl} target="_blank" rel="noreferrer">Open web app</a>
      {apkUrl && <a className="button button--outline" href={apkUrl} download>Get the app</a>}
    </div>
  );
}
