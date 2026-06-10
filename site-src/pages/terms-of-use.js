export default {
  key: "terms",
  route: "terms-of-use",
  bodyClass: "page-subpage page-legal",
  title: "Terms of Use - VocaTok",
  description:
    "Read the VocaTok Terms of Use for access, billing, third-party services, and the limits that apply when using the app.",
  render() {
    return `
      <main class="page-main">
        <section class="page-intro">
          <div class="container">
            <div class="page-intro-copy page-intro-copy-legal reveal">
              <h1 class="section-title">Terms of Use</h1>
              <p class="section-sub">
                These Terms govern your access to and use of the VocaTok app and related services.
              </p>
              <p class="page-intro-meta">Last updated: June 10, 2026</p>
            </div>
          </div>
        </section>

        <section class="legal-section">
          <div class="container">
            <article class="legal-copy reveal">
              <p>
                These Terms of Use ("Terms") govern your access to and use of the VocaTok app and related services provided by VocaTok ("VocaTok," "we," "our," or "us").
              </p>
              <p>
                By downloading, accessing, or using VocaTok, you agree to these Terms. If you do not agree, do not use the app.
              </p>

              <section class="content-section">
                <h2>1. Acceptance and Use of the App</h2>
                <p>
                  VocaTok is a vocabulary learning app for personal, non-commercial use. We give you a limited, non-transferable, revocable permission to use the app under these Terms.
                </p>
              </section>

              <section class="content-section">
                <h2>2. User Content and Acceptable Use</h2>
                <p>
                  You may create, import, save, or manage content in VocaTok, including vocabulary, notes, tags, collections, stories, and related study materials.
                </p>
                <p>
                  You are responsible for the content you add and for making sure you have the right to use, import, share, or export it.
                </p>
                <p>You must not use VocaTok to:</p>
                <ul>
                  <li>break the law or violate the rights of others</li>
                  <li>upload or distribute harmful, abusive, deceptive, or unlawful content</li>
                  <li>interfere with the app's operation, security, billing, or availability</li>
                  <li>misuse ads, purchases, subscriptions, or third-party features</li>
                </ul>
              </section>

              <section class="content-section">
                <h2>3. Premium Features and Billing</h2>
                <p>VocaTok may offer paid features, subscriptions, or one-time purchases.</p>
                <p>If you make a purchase:</p>
                <ul>
                  <li>payment is handled by Apple, Google, or the relevant platform billing system</li>
                  <li>pricing, taxes, renewals, cancellations, and refunds may be governed by platform rules</li>
                  <li>subscription management may need to be completed through your app store account</li>
                </ul>
                <p>We may update premium features, pricing, or availability over time.</p>
              </section>

              <section class="content-section">
                <h2>4. Ads and Third-Party Services</h2>
                <p>
                  The free version of VocaTok may include ads. Some features also rely on third-party services, such as subscription providers, advertising providers, translation or text-to-speech providers, and external dictionary or pronunciation sources.
                </p>
                <p>
                  We do not control third-party services, third-party content, or their policies. Your use of those features may also be subject to separate third-party terms.
                </p>
              </section>

              <section class="content-section">
                <h2>5. Availability and Educational Use</h2>
                <p>
                  We may update, pause, or discontinue any part of VocaTok at any time.
                </p>
                <p>
                  VocaTok is a study tool. We do not guarantee uninterrupted access, error-free operation, translation accuracy, pronunciation accuracy, dictionary completeness, or any specific learning result.
                </p>
              </section>

              <section class="content-section">
                <h2>6. Disclaimer and Limited Liability</h2>
                <p>
                  VocaTok is provided "as is" and "as available."
                </p>
                <p>
                  We are not responsible for indirect, incidental, or consequential loss arising from your use of the app. If something goes wrong, our liability will be limited to the amount you paid for VocaTok, if any.
                </p>
              </section>

              <section class="content-section">
                <h2>7. Changes and Contact</h2>
                <p>
                  We may update these Terms from time to time. If we make material changes, we may update the date above and, where appropriate, provide notice in the app or through the relevant app store listing. Your continued use of VocaTok after updated Terms take effect means you accept the revised Terms.
                </p>
                <p>If you have questions about these Terms, you can contact:</p>
                <p><strong>VocaTok</strong><br />Email: <a href="mailto:anhutf@gmail.com">anhutf@gmail.com</a></p>
              </section>
            </article>
          </div>
        </section>
      </main>
    `;
  },
};
