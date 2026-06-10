export default {
  key: "privacy",
  route: "privacy-policy",
  bodyClass: "page-subpage page-legal",
  title: "Privacy Policy - VocaTok",
  description:
    "Read the VocaTok Privacy Policy, including what information the app handles, how it is used, and the choices available to users.",
  render() {
    return `
      <main class="page-main">
        <section class="page-intro">
          <div class="container">
            <div class="page-intro-copy page-intro-copy-legal reveal">
              <h1 class="section-title">Privacy Policy</h1>
              <p class="section-sub">
                This page explains what information VocaTok handles, how it is used, when it may be shared, and the choices you have when using the app.
              </p>
              <p class="page-intro-meta">Last updated: June 10, 2026</p>
            </div>
          </div>
        </section>

        <section class="legal-section">
          <div class="container">
            <article class="legal-copy reveal">
              <p>
                VocaTok ("VocaTok," "we," "our," or "us") provides a mobile app for vocabulary learning. This Privacy Policy explains what information VocaTok handles, how it is used, when it may be shared, and what choices you have when using the app.
              </p>

              <section class="content-section">
                <h2>1. Introduction</h2>
                <p>
                  This Privacy Policy applies to the VocaTok app and related pages or support channels that link to it.
                </p>
                <p>
                  By using VocaTok, you understand that some features rely on third-party services or platform providers such as Apple, Google, subscription services, advertising services, translation or text-to-speech providers, and external dictionary or pronunciation sources.
                </p>
              </section>

              <section class="content-section">
                <h2>2. Information We Handle</h2>
                <p>Depending on the features you use, VocaTok may handle:</p>
                <ul>
                  <li>study content you create in the app, such as vocabulary, notes, tags, collections, stories, and learning progress</li>
                  <li>app preferences and reminder settings</li>
                  <li>subscription or purchase status needed to unlock premium features</li>
                  <li>ad-related device or app information processed by advertising providers in the free version</li>
                  <li>text or request data sent when you use translation, text-to-speech, or external dictionary and pronunciation features</li>
                  <li>files created when you choose to share or save content from the app</li>
                </ul>
                <p>Most study data in VocaTok is stored locally on your device.</p>
              </section>

              <section class="content-section">
                <h2>3. How We Use Information</h2>
                <p>VocaTok uses information to:</p>
                <ul>
                  <li>provide vocabulary learning features</li>
                  <li>save your progress and preferences</li>
                  <li>schedule reminders and notifications you enable</li>
                  <li>support translation, audio, pronunciation, and lookup tools</li>
                  <li>process purchases, subscriptions, and restore premium access</li>
                  <li>show or manage ads in the free experience</li>
                  <li>support sharing and image saving features</li>
                  <li>maintain app reliability, security, and basic operations</li>
                </ul>
              </section>

              <section class="content-section">
                <h2>4. Sharing and Third-Party Services</h2>
                <p>We do not sell your personal information.</p>
                <p>VocaTok may rely on or share limited information with third-party services in these cases:</p>
                <ul>
                  <li>Google Mobile Ads (AdMob) may process ad-related information in the free version</li>
                  <li>RevenueCat and the relevant app store platform help manage subscriptions, purchases, and restoring premium access</li>
                  <li>some translation, pronunciation, and dictionary lookup features may rely on external sources when you actively use those features</li>
                  <li>if you choose to share or save content, the app may pass that content to the app or service you selected</li>
                </ul>
                <p>Third-party services follow their own terms and privacy policies.</p>
              </section>

              <section class="content-section">
                <h2>5. Data Storage, Retention, and Your Choices</h2>
                <p>
                  Much of VocaTok's study data is stored locally on your device. We keep information for as long as needed to operate the app, maintain your saved content and settings, and support purchases or related services.
                </p>
                <p>You may be able to reduce or remove data by:</p>
                <ul>
                  <li>deleting content in the app</li>
                  <li>resetting app data</li>
                  <li>disabling notifications</li>
                  <li>revoking permissions in your device settings</li>
                  <li>managing subscriptions through Apple App Store or Google Play</li>
                  <li>uninstalling the app</li>
                </ul>
                <p>Third-party services may keep records according to their own retention policies.</p>
              </section>

              <section class="content-section">
                <h2>6. Security and Children's Privacy</h2>
                <p>
                  We take reasonable steps to protect information used by VocaTok, but no method of storage or transmission is completely secure.
                </p>
                <p>
                  VocaTok is not intended for children who should not provide personal information through the app. If you believe a child-related privacy issue needs review, please contact us.
                </p>
              </section>

              <section class="content-section">
                <h2>7. Changes and Contact</h2>
                <p>
                  We may update this Privacy Policy from time to time. If we make material changes, we may update the date above and, where appropriate, provide notice in the app or through the relevant app store listing.
                </p>
                <p>
                  If you have questions about this Privacy Policy, you can contact:
                </p>
                <p><strong>VocaTok</strong><br />Email: <a href="mailto:anhutf@gmail.com">anhutf@gmail.com</a></p>
              </section>
            </article>
          </div>
        </section>
      </main>
    `;
  },
};
