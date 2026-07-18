import { site } from "../data/site.js";

const screens = [
  "screen-01.png",
  "screen-02.png",
  "screen-03.png",
  "screen-04.png",
  "screen-05.png",
  "screen-06.png",
  "screen-07.png",
  "screen-08.png",
  "screen-09.png",
];

const phonePositions = [
  "left2",
  "left1",
  "center",
  "right1",
  "right2",
  "right2",
  "right2",
  "right2",
  "right2",
];

const featureSections = [
  {
    number: "01 — Feed and review flow",
    title: "Learn from a word feed that keeps review close",
    description:
      "Swipe into new words, open pronunciation fast, and move straight into review without losing momentum. The flow is built to make each word easy to understand and easy to revisit.",
    checklist: [
      "Swipe between discovery and review screens",
      "Audio, examples, and quick meaning support",
      "Reveal-and-rate review that feels light enough to repeat",
    ],
    primaryScreenshot: "screen-01.png",
    secondaryScreenshots: ["screen-02.png", "screen-10.png"],
    reverse: false,
  },
  {
    number: "02 — Build your own vocabulary system",
    title: "Add words, shape packs, and study what matters",
    description:
      "Build your own study base instead of relying on a fixed course. Add words, sort them into collections and tags, and turn them into practice flows that match what you actually want to learn.",
    checklist: [
      "Add words manually or start from a clean draft",
      "Organize vocabulary by collection, tag, or pack",
      "Choose practice setups around the words you want to keep",
    ],
    primaryScreenshot: "screen-20.png",
    secondaryScreenshots: ["screen-06.png", "screen-11.png"],
    reverse: true,
  },
  {
    number: "03 — Track progress and stay consistent",
    title: "See saved words, streaks, and progress at a glance",
    description:
      "Keep motivation visible with progress screens that show what you have saved, what you have covered, and where your momentum is growing. The app makes progress feel concrete instead of hidden.",
    checklist: [
      "Save important words for easy return later",
      "Track streaks, review history, and study time",
      "See pack and tag progress so weak spots stand out",
    ],
    primaryScreenshot: "screen-05.png",
    secondaryScreenshots: ["screen-04.png", "screen-07.png"],
    reverse: false,
  },
];

function renderPhoneCards(context) {
  return screens
    .map(
      (screen, index) => `
          <div class="phone-card" data-pos="${phonePositions[index]}" data-index="${index}">
            <div class="phone-shell">
              <div class="phone-screen">
                <img
                  src="${context.asset(`images/${screen}`)}"
                  alt="VocaTok app screen ${index + 1}"
                  style="width: 100%; height: 100%; object-fit: cover; display: block"
                  loading="lazy"
                />
              </div>
            </div>
          </div>`,
    )
    .join("");
}

function renderFeatureShot(context, screenshot, label, className) {
  return `
    <div class="feature-shot ${className}">
      <img
        class="feature-shot-image"
        src="${context.asset(`images/${screenshot}`)}"
        alt="${label}"
        loading="lazy"
      />
    </div>`;
}

function renderFeatureVisual(feature, context) {
  const [secondaryLeft, secondaryRight] = feature.secondaryScreenshots;

  return `
    <div class="feature-visual reveal reveal-delay-1">
      <div class="feature-shot-layout">
        ${renderFeatureShot(context, secondaryLeft, `${feature.title} supporting screen 1`, "feature-shot-secondary feature-shot-secondary-left")}
        ${renderFeatureShot(context, feature.primaryScreenshot, `${feature.title} main screen`, "feature-shot-primary")}
        ${renderFeatureShot(context, secondaryRight, `${feature.title} supporting screen 2`, "feature-shot-secondary feature-shot-secondary-right")}
      </div>
    </div>`;
}

function renderFeatureRow(feature, context) {
  return `
    <div class="feature-row${feature.reverse ? " reverse" : ""}">
      <div class="feature-content reveal">
        <div class="feature-number">${feature.number}</div>
        <h3 class="feature-title">${feature.title}</h3>
        <p class="feature-desc">
          ${feature.description}
        </p>
        <div class="feature-checklist">
          ${feature.checklist
            .map(
              (item) =>
                `<div class="feature-check"><div class="check-icon">✓</div><span>${item}</span></div>`,
            )
            .join("")}
        </div>
      </div>
      ${renderFeatureVisual(feature, context)}
    </div>`;
}

export default {
  key: "home",
  route: "",
  bodyClass: "page-home",
  title: "VocaTok - Learn English Vocabulary",
  description:
    "Learn English vocabulary through a swipeable feed, spaced repetition reviews, pronunciation, and practical study modes.",
  render(context) {
    return `
      <main>
        <section class="hero">
          <div class="container">
            <div class="hero-inner">
              <div class="hero-content">
                <h1 class="hero-title reveal reveal-delay-1">
                  VocaTok,<br /><em>Learn vocabulary the TikTok way</em>
                </h1>
                <p class="hero-sub reveal reveal-delay-2">
                  Learn English vocabulary through a swipeable feed, spaced repetition reviews, real dictionary definitions, and natural pronunciation. Build lasting vocabulary with a learning experience designed for daily practice.
                </p>
                <div class="hero-actions reveal reveal-delay-3">
                  <a href="${site.downloadLinks.appStore}" class="btn-primary-lg">
                    Download
                    <img
                      src="${context.asset("images/icon/app-store.png")}"
                      alt="Download on the App Store"
                      style="height: 20px; display: block"
                    />
                  </a>
                  <a href="#" class="btn-primary-lg">
                    Get it on
                    <img
                      src="${context.asset("images/icon/google-play.png")}"
                      alt="Get it on Google Play"
                      style="height: 20px; display: block"
                    />
                  </a>
                </div>
                
              </div>
              <div class="hero-visual reveal reveal-delay-2">
                <div class="hero-dashboard">
                  <img
                    class="dashboard-body"
                    src="${context.asset("images/icon/vocatok-logo.png")}"
                    alt="VocaTok logo preview"
                    style="width: 100%; height: 100%; object-fit: cover; display: block"
                    loading="lazy"
                  />
                </div>
                <div class="hero-float-badge">
                  <div class="float-badge-icon">✦</div>
                  <div class="float-badge-text">
                    <strong>Longman Dictionary</strong>
                    <span>Definitions, IPA, example audio, and examples</span>
                  </div>
                </div>
                <div class="hero-float-badge-2">
                  <div class="float-badge-2-val">SRS</div>
                  <div class="float-badge-2-label">Smart spaced repetition</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div class="ticker-section">
          <div class="ticker-label">Built for every vocabulary goal</div>
          <div class="ticker-track-wrap">
            <div class="ticker-track">
              <div class="ticker-item">Daily Conversation</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">Travel English</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">Business English</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">TOEIC Preparation</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">IELTS Academic</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">English for Work</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">Speaking Practice</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">Academic English</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">Daily Conversation</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">Travel English</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">Business English</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">TOEIC Preparation</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">IELTS Academic</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">English for Work</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">Speaking Practice</div>
              <div class="ticker-dot"></div>
              <div class="ticker-item">Academic English</div>
              <div class="ticker-dot"></div>
            </div>
          </div>
        </div>

        <section class="carousel-section" id="screens">
          <div class="container">
            <div class="carousel-header">
              <div class="section-label reveal">Mobile App</div>
              <h2 class="section-title reveal reveal-delay-1">
                Built for daily vocabulary practice,<br /><em>wherever you are</em>
              </h2>
              <p class="section-sub reveal reveal-delay-2">
                Swipe through vocabulary cards, track your progress, and review at the right time with spaced repetition. Learning English has never felt this simple.
              </p>
            </div>
          </div>
          <div class="carousel-zoom">
            <button class="zoom-btn" id="zoomOut" aria-label="Zoom out">−</button>
            <div class="zoom-pips" id="zoomPips"></div>
            <button class="zoom-btn" id="zoomIn" aria-label="Zoom in">+</button>
          </div>

          <div class="carousel-stage" id="carouselStage">
            <div class="carousel-track" id="carouselTrack">
              ${renderPhoneCards(context)}
            </div>
          </div>

          <div style="display: flex; align-items: center; justify-content: center; gap: 24px; width: 100%; margin-top: 48px;">
            <button class="carousel-btn" id="carouselPrev" aria-label="Previous screen">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div class="carousel-dots" id="carouselDots"></div>
            <button class="carousel-btn" id="carouselNext" aria-label="Next screen">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </section>

        <section class="features-section" id="features">
          <div class="container">
            <div class="features-header">
              <div class="section-label reveal">Features</div>
              <h2 class="section-title reveal reveal-delay-1">
                Everything you need to <em>remember vocabulary</em>
              </h2>
              <p class="section-sub reveal reveal-delay-2">
                VocaTok combines real app flows for discovery, review, and practice so you can keep useful vocabulary close and come back without friction.
              </p>
            </div>
            ${featureSections.map((feature) => renderFeatureRow(feature, context)).join("")}
          </div>
        </section>

        <section class="pricing-section" id="pricing">
          <div class="container">
            <div class="pricing-header">
              <div class="section-label reveal">Subscription</div>
              <h2 class="section-title reveal reveal-delay-1">
                Choose the plan that <em>fits you</em>
              </h2>
              <p class="section-sub reveal reveal-delay-2">
                Start free, then upgrade if you want more room to learn without ads and unlock premium study tools.
              </p>
            </div>
            <div class="pricing-grid">
              <div class="pricing-card reveal">
                <div class="pricing-tier">Free</div>
                <div class="pricing-price">
                  <span class="price-currency">$</span>
                  <span class="price-amount">0</span>
                </div>
                <p class="pricing-desc">A simple way to get started every day.</p>
                <div class="pricing-divider"></div>
                <div class="pricing-features">
                  <div class="pricing-feature"><div class="pricing-check">✓</div><span>Swipeable daily learning</span></div>
                  <div class="pricing-feature"><div class="pricing-check">✓</div><span>Core dictionary and pronunciation support</span></div>
                  <div class="pricing-feature"><div class="pricing-check">✓</div><span>Review and practice basics</span></div>
                  <div class="pricing-feature"><div class="pricing-check">✓</div><span>Some premium limits apply</span></div>
                  <div class="pricing-feature"><div class="pricing-check">✓</div><span>Ads are included</span></div>
                </div>
              </div>
              <div class="pricing-card featured reveal reveal-delay-1">
                <div class="pricing-badge">Most Popular</div>
                <div class="pricing-tier">Yearly</div>
                <div class="pricing-price">
                  <span class="price-currency">$</span>
                  <span class="price-amount">7.99</span>
                  <span class="price-period">&nbsp;/ year</span>
                </div>
                <p class="pricing-desc">Unlock the full VocaTok experience.</p>
                <div class="pricing-divider"></div>
                <div class="pricing-features">
                  <div class="pricing-feature"><div class="pricing-check">✓</div><span>Ad-free experience</span></div>
                  <div class="pricing-feature"><div class="pricing-check">✓</div><span>Unlimited AI-powered features</span></div>
                  <div class="pricing-feature"><div class="pricing-check">✓</div><span>Add vocabulary packs without limits</span></div>
                  <div class="pricing-feature"><div class="pricing-check">✓</div><span>Future premium updates</span></div>
                  <div class="pricing-feature"><div class="pricing-check">✓</div><span>All premium study tools unlocked</span></div>
                </div>
              </div>
              <div class="pricing-card reveal reveal-delay-2">
                <div class="pricing-tier">Lifetime</div>
                <div class="pricing-price">
                  <span class="price-currency">$</span>
                  <span class="price-amount">24.99</span>
                  <span class="price-period">&nbsp;/ pay once</span>
                </div>
                <p class="pricing-desc">One payment, long-term access.</p>
                <div class="pricing-divider"></div>
                <div class="pricing-features">
                  <div class="pricing-feature"><div class="pricing-check">✓</div><span>Everything in Premium</span></div>
                  <div class="pricing-feature"><div class="pricing-check">✓</div><span>Lifetime access</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="testimonials-section" id="testimonials">
      <div class="container">
        <div class="testimonials-header">
          <div class="section-label reveal">Learner Reviews</div>
          <h2 class="section-title reveal reveal-delay-1">
            Loved by <em>English learners</em>
          </h2>
          <p class="section-sub reveal reveal-delay-2">
            Real feedback from learners building their vocabulary with VocaTok.
          </p>
        </div>
        <div class="testimonials-grid">
          <div class="testimonial-card tall reveal">
            <div class="testimonial-stars">
              <span>★</span><span>★</span><span>★</span><span>★</span
              ><span>★</span>
            </div>
            <p class="testimonial-quote">
              I built VocaTok as a simpler way to learn and remember English
              vocabulary. As someone who wanted a more enjoyable daily learning
              flow, I hope this app can help more learners study consistently,
              review at the right time, and feel more confident with English.
            </p>
            <div class="testimonial-author">
              <div class="author-avatar">VT</div>
              <div>
                <div class="author-name">VocaTok Team</div>
                <div class="author-role">Creator of VocaTok</div>
              </div>
            </div>
          </div>
          <div class="testimonial-card reveal reveal-delay-1">
            <div class="testimonial-stars">
              <span>💬</span>
            </div>
            <p class="testimonial-quote">
              "Download VocaTok and let us know what you think!"
            </p>
            <div class="testimonial-author">
              <div class="author-avatar">U</div>
              <div>
                <div class="author-name">User</div>
              </div>
            </div>
          </div>
          <div class="testimonial-card reveal reveal-delay-2">
            <div class="testimonial-stars">
              <span>💬 💬</span>
            </div>
            <p class="testimonial-quote">
              "Download VocaTok and let us know what you think!"
            </p>
            <div class="testimonial-author">
              <div class="author-avatar">U</div>
              <div>
                <div class="author-name">User</div>
              </div>
            </div>
          </div>
          <div class="testimonial-card reveal reveal-delay-1">
            <div class="testimonial-stars">
              <span>💬 💬 💬</span>
            </div>
            <p class="testimonial-quote">
              "Download VocaTok and let us know what you think!"
            </p>
            <div class="testimonial-author">
              <div class="author-avatar">U</div>
              <div>
                <div class="author-name">User</div>
              </div>
            </div>
          </div>
          <div class="testimonial-card reveal reveal-delay-2">
            <div class="testimonial-stars">
              <span>💬 💬 💬 💬</span>
            </div>
            <p class="testimonial-quote">
              "Download VocaTok and let us know what you think!"
            </p>
            <div class="testimonial-author">
              <div class="author-avatar">U</div>
              <div>
                <div class="author-name">User</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

        <section class="cta-section">
          <div class="container">
            <div class="cta-inner reveal">
              <div class="cta-content">
                <div class="cta-label">✦ Start Learning Today</div>
                <h2 class="cta-title">
                  Ready to grow your<br /><em>English vocabulary?</em>
                </h2>
                <p class="cta-sub">
                  Swipe through vocabulary cards, review at the right time, and build lasting English vocabulary with VocaTok.
                </p>
              </div>
              <div class="cta-actions">
                <a href="${site.downloadLinks.appStore}" class="btn-cta-primary">
                  Download
                  <img src="${context.asset("images/icon/app-store.png")}" alt="Download on the App Store" style="height: 20px; display: block" />
                </a>
                <a href="#" class="btn-cta-ghost">
                  Get it on
                  <img src="${context.asset("images/icon/google-play.png")}" alt="Get it on Google Play" style="height: 20px; display: block" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    `;
  },
};
