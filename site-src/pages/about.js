export default {
  key: "about",
  route: "about",
  bodyClass: "page-subpage page-about",
  title: "About VocaTok",
  description:
    "Learn why VocaTok was built, what it helps with, and how it approaches vocabulary practice for English learners.",
  render(context) {
    return `
      <main class="page-main">
        <section class="page-intro">
          <div class="container">
            <div class="page-intro-copy reveal">
              <h1 class="section-title">A calmer way to build <br /><em>English vocabulary</em></h1>
              <p class="section-sub">
                VocaTok is a vocabulary learning app built to make daily English practice feel lighter and easier to return to. It combines a swipeable flow, smart review timing, and practical study tools so learning stays consistent instead of overwhelming.
              </p>
            </div>
          </div>
        </section>

        <section class="legal-section">
          <div class="container">
            <article class="about-copy reveal">
              <section class="content-section">
                <div class="section-label">Why it exists</div>
                <h2 class="about-heading">Vocabulary practice should be easier to keep up with</h2>
                <p>
                  Many learners know repetition matters, but study habits are hard to keep when the flow feels heavy, distracting, or hard to restart. VocaTok was built to lower that friction so a few words each day feels realistic.
                </p>
                <p>
                  The idea is simple: help you open the app, understand a word quickly, return at the right time, and build memory through repeated but manageable exposure.
                </p>
              </section>

              <section class="content-section">
                <div class="section-label">What it helps with</div>
                <h2 class="about-heading">From first exposure to review and recall</h2>
                <p>
                  VocaTok brings the core pieces of vocabulary practice into one flow so you can stay with the same words long enough to remember them.
                </p>
                <ul>
                  <li>discover useful words in a swipeable feed that is easy to start</li>
                  <li>check pronunciation, meaning, and quick translation when you need context</li>
                  <li>save words with favorites, notes, and vocabulary packs that fit your study style</li>
                  <li>come back through reminders, review timing, and practice modes that support recall</li>
                </ul>
                <p>
                  The goal is not to turn study into a complicated system. It is to keep useful words in front of you often enough that they start to stick.
                </p>
              </section>

              <section class="content-section">
                <div class="section-label">How it stays simple</div>
                <h2 class="about-heading">Focused tools instead of a crowded study flow</h2>
                <p>
                  VocaTok is being shaped as an indie study companion for learners who want consistency more than noise. The focus stays on useful words, clear review timing, and short sessions that feel easy to continue.
                </p>
                <p>
                  Notes, favorites, notifications, and packs are there to support the learning flow, not turn it into a setup-heavy routine. A short session you actually finish is more valuable than a perfect system you rarely open.
                </p>
              </section>

              <section class="content-section">
                <div class="section-label">Contact</div>
                <h2 class="about-heading">Questions, feedback, or collaboration</h2>
                <p>
                  If you want to share feedback, ask a question, or get in touch about VocaTok, you can reach out here.
                </p>
                <div class="about-contact-links">
                  <p><strong>Email:</strong> <a href="mailto:anhutf@gmail.com">anhutf@gmail.com</a></p>
                
                </div>
              </section>
            </article>
          </div>
        </section>
      </main>
    `;
  },
};
