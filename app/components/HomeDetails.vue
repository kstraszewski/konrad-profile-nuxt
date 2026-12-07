<template>
  <div class="home-details">
    <div class="details-wrap">
      <section id="track" class="details-section context-section" aria-labelledby="context-heading">
        <div class="section-intro">
          <span class="section-kicker">The long version, briefly</span>
          <h2 id="context-heading">A little <br />context.</h2>
          <p>
            I started at Finpack in 2017, led Lendi’s 6-person frontend team from 2020
            to 2023, and worked as an AI Builder at <a :href="profile.links.neoiq.href" target="_blank" rel="noopener noreferrer">NeoIQ</a> in 2023–2024. I worked as AI Manager at Lendi from 2024 to 2026.
          </p>
          <a href="/api/cv/general.pdf" class="text-link" download="Konrad Straszewski CV.pdf">Download CV <HomeIcon name="download" /></a>
        </div>

        <div class="history-list">
          <details v-for="item in profile.track.experience" :key="`${item.org}-${item.role}`" class="history-item">
            <summary>
              <span class="history-year">{{ item.year }}</span>
              <span class="history-position">
                <strong>{{ item.role }}</strong>
                <span><a v-if="item.website" :href="item.website" target="_blank" rel="noopener noreferrer" @click.stop>{{ item.org }} <HomeIcon name="arrow-up-right" :size="15" /></a><template v-else>{{ item.org }}</template></span>
              </span>
              <span class="expand-mark" aria-hidden="true" />
            </summary>
            <p>{{ item.description }}</p>
          </details>
        </div>
      </section>

      <section id="talks" class="details-section sharing-section" aria-labelledby="sharing-heading">
        <div class="section-intro">
          <span class="section-kicker">Sharing what I learn</span>
          <h2 id="sharing-heading">Talks &amp;<br />workshops.</h2>
        </div>

        <ul class="sharing-list">
          <li>
            <span class="section-kicker">Conference speaker</span>
            <h3>{{ profile.sharing.talk.event }}</h3>
            <p class="sharing-meta"><time :datetime="profile.sharing.talk.date">{{ profile.sharing.talk.dateLabel }}</time> · {{ profile.sharing.talk.location }}</p>
            <p class="sharing-description" lang="pl">{{ profile.sharing.talk.title }}</p>
            <a :href="profile.sharing.talk.href" class="text-link" target="_blank" rel="noopener noreferrer">See the event agenda <HomeIcon name="arrow-up-right" :size="18" /></a>
          </li>
          <li>
            <span class="section-kicker">AI workshops</span>
            <h3>Practical AI, in groups.</h3>
            <p class="sharing-description">{{ profile.sharing.workshops }}</p>
          </li>
        </ul>
      </section>

      <section id="principles" class="details-section principles-section" aria-labelledby="principles-heading">
        <div class="section-intro">
          <span class="section-kicker">How I approach the work</span>
          <h2 id="principles-heading">A few things <br />I believe.</h2>
        </div>

        <div class="principle-list">
          <details v-for="item in profile.principles.items" :key="item.number" class="principle-item">
            <summary>
              <span class="principle-number">{{ item.number }}</span>
              <strong>{{ item.heading }}</strong>
              <span class="expand-mark" aria-hidden="true" />
            </summary>
            <p>{{ item.description }}</p>
          </details>
        </div>
      </section>

      <div class="working-notes">
        <section id="technologies" class="tools-section" aria-labelledby="tools-heading">
          <span class="section-kicker">Tools I work with</span>
          <h2 id="tools-heading">The working set.</h2>
          <ul class="technology-list" aria-label="Technologies">
            <li v-for="technology in technologyLinks" :key="technology.href">
              <a :href="technology.href">{{ technology.label }}</a>
            </li>
          </ul>
          <ProfileActivityStats compact class="tools-activity" />
        </section>

        <section id="interests" class="exploration-section" aria-labelledby="exploration-heading">
          <span class="section-kicker">Currently exploring</span>
          <h2 id="exploration-heading">What comes next.</h2>
          <ul class="exploration-list">
            <li v-for="item in explorations" :key="item.number">
              <NuxtLink v-if="item.tag === 'AI-to-UI'" :to="profile.links.aiToUi.href" class="exploration-demo">{{ item.title }} demo</NuxtLink>
              <span v-else>{{ item.title }}</span>
              <span class="exploration-tag">{{ item.tag }}</span>
              <p v-if="item.featured" class="exploration-description">{{ item.description }}</p>
            </li>
          </ul>
          <NuxtLink :to="profile.links.mcp.href" class="text-link">
            Try my profile as an MCP app <HomeIcon name="arrow-up-right" />
          </NuxtLink>
        </section>
      </div>

      <section id="about" class="personal-note" aria-labelledby="personal-heading">
        <span id="personal-heading" class="section-kicker">Away from the keyboard</span>
        <p>
          Boxing, cars, and a curiosity about how things work.
          <span>I try to be direct, fair, and useful to the people around me.</span>
        </p>
      </section>
    </div>

    <footer id="contact" class="contact-section" aria-labelledby="contact-heading">
      <div class="details-wrap">
        <span class="contact-kicker">Let’s make something useful</span>
        <div class="contact-main">
          <h2 id="contact-heading">Have a<br /><span>good problem?</span></h2>
          <div class="contact-invitation">
            <p>Products, teams, or a new way of doing things.<br />I’d like to hear what you’re working on.</p>
            <a class="email-link" :href="profile.links.email.href" @click="onContactLinkClick(profile.links.email)">
              <span>{{ profile.links.email.value }}</span>
              <HomeIcon name="arrow-up-right" :size="22" />
            </a>
          </div>
        </div>

        <div class="contact-links">
          <a
            v-for="item in contactLinks"
            :key="item.label"
            :href="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
            @click="onContactLinkClick(item)"
          >
            {{ item.label === 'Phone' ? item.value : item.label }} <HomeIcon name="arrow-up-right" :size="18" />
          </a>
          <a href="/api/cv/general.pdf" download="Konrad Straszewski CV.pdf">CV <HomeIcon name="download" :size="18" /></a>
        </div>

        <div class="site-signoff">
          <span>© {{ profile.person.name }} · 2026</span>
          <span>{{ profile.person.location }}</span>
          <a href="#top">Back to top <HomeIcon name="arrow-up" :size="18" /></a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { profile, technologyLinks } from '~/data/profile'

const posthog = usePostHog()
const explorations = [
  ...profile.interests.items.filter((item) => item.featured),
  ...profile.interests.items.slice(0, 3)
]
const contactLinks = [profile.links.github, profile.links.linkedin, profile.links.medium, profile.links.aiToUi, profile.links.phone]

const onContactLinkClick = (item) => {
  posthog?.capture('contact_link_clicked', {
    label: item.label,
    href: item.href,
  })
}
</script>

<style scoped>
.home-details {
  color: var(--home-ink, #17191b);
  background: var(--home-paper, #f4f5f6);
  font-family: var(--home-font, 'Inter Tight', Arial, sans-serif);
}

.details-wrap {
  width: calc(100% - 96px);
  max-width: 1200px;
  margin-inline: auto;
}

.details-section {
  display: grid;
  grid-template-columns: 1fr 1.7fr;
  gap: 84px;
  padding-block: 76px;
  border-top: 1px solid var(--home-line, #d8dbdf);
}

section,
footer {
  scroll-margin-top: 90px;
}

.section-kicker,
.contact-kicker {
  display: block;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;
}

.section-kicker {
  color: var(--home-muted, #666b75);
}

h2 {
  margin: 22px 0 0;
  font-size: 42px;
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1.05;
}

.section-intro > p {
  max-width: 310px;
  margin: 26px 0 22px;
  color: var(--home-muted, #666b75);
  font-size: 15px;
  line-height: 1.65;
}

.text-link {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  min-height: 44px;
  color: var(--home-ink, #17191b);
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
}

.text-link > .home-icon {
  color: var(--home-blue, #2949ed);
}

.sharing-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--home-ink, #17191b);
}

.sharing-list li {
  padding: 24px 0;
  border-bottom: 1px solid var(--home-line, #d8dbdf);
}

.sharing-list h3 {
  margin: 12px 0 0;
  font-size: 22px;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: -0.02em;
}

.sharing-meta {
  margin: 9px 0 0;
  color: var(--home-muted, #666b75);
  font-size: 13px;
  line-height: 1.6;
}

.sharing-description {
  max-width: 560px;
  margin: 14px 0 8px;
  font-size: 15px;
  line-height: 1.65;
}

.history-list,
.principle-list {
  border-top: 1px solid var(--home-ink, #17191b);
}

details {
  border-bottom: 1px solid var(--home-line, #d8dbdf);
}

summary {
  display: grid;
  align-items: center;
  cursor: pointer;
  list-style: none;
  -webkit-tap-highlight-color: transparent;
}

summary::-webkit-details-marker {
  display: none;
}

summary::marker {
  content: '';
}

.history-item summary {
  grid-template-columns: 110px 1fr 16px;
  gap: 22px;
  min-height: 79px;
  padding-block: 17px;
}

.history-year {
  align-self: start;
  padding-top: 2px;
  color: var(--home-muted, #666b75);
  font-size: 13px;
  line-height: 1.5;
  font-variant-numeric: tabular-nums;
}

.history-position {
  display: grid;
  gap: 5px;
}

.history-position strong {
  font-size: 16px;
  font-weight: 500;
  line-height: 1.3;
}

.history-position > span {
  color: var(--home-muted, #666b75);
  font-size: 13px;
  line-height: 1.4;
}

.history-position a {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.expand-mark {
  position: relative;
  width: 12px;
  height: 12px;
  justify-self: end;
  color: var(--home-muted, #666b75);
}

.expand-mark::before,
.expand-mark::after {
  position: absolute;
  top: 5px;
  left: 0;
  width: 12px;
  height: 1px;
  background: currentColor;
  content: '';
}

.expand-mark::after {
  transform: rotate(90deg);
  transition: transform 180ms cubic-bezier(.22, 1, .36, 1);
}

details[open] .expand-mark::after {
  transform: rotate(0deg);
}

details[open] summary {
  color: var(--home-blue, #2949ed);
}

details[open] .principle-number,
details[open] .history-year {
  color: var(--home-blue, #2949ed);
}

details > p {
  margin: 0;
  padding: 0 38px 23px 132px;
  color: var(--home-muted, #666b75);
  font-size: 14px;
  line-height: 1.65;
}

details[open] > p {
  animation: details-in 240ms cubic-bezier(.22, 1, .36, 1) both;
}

details:has(> summary:focus-visible) .expand-mark::after {
  transition: none;
}

details[open]:has(> summary:focus-visible) > p {
  animation: none;
}

.history-position,
.principle-item strong {
  transition: transform 260ms cubic-bezier(.22, 1, .36, 1);
}

@keyframes details-in {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}

.principles-section {
  padding-block: 68px;
}

.principle-item summary {
  grid-template-columns: 30px 1fr 16px;
  gap: 18px;
  min-height: 74px;
  padding-block: 18px;
}

.principle-number {
  color: var(--home-muted, #666b75);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.principle-item strong {
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.3;
}

.principle-item > p {
  padding-left: 48px;
}

.working-notes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 84px;
  padding-block: 60px;
  border-top: 1px solid var(--home-line, #d8dbdf);
}

.working-notes h2 {
  margin-top: 18px;
  font-size: 30px;
  letter-spacing: -0.035em;
}

.technology-list,
.exploration-list {
  padding: 0;
  list-style: none;
}

.technology-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 0;
  margin: 30px 0 0;
  max-width: 475px;
}

.tools-activity {
  margin-top: 24px;
}

.technology-list li {
  color: var(--home-muted, #666b75);
  font-size: 17px;
  line-height: 1.5;
}

.technology-list li:not(:last-child)::after {
  margin-inline: 11px;
  color: #a5a9b0;
  content: '/';
}

.technology-list a {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: var(--home-line, #d8dbdf);
  text-underline-offset: 3px;
}

.technology-list a:hover,
.technology-list a:focus-visible {
  color: var(--home-blue, #2949ed);
  text-decoration-color: currentColor;
}

.exploration-list {
  margin: 24px 0 12px;
}

.exploration-list li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 6px 20px;
  padding-block: 11px;
  border-bottom: 1px solid var(--home-line, #d8dbdf);
  font-size: 15px;
}

.exploration-tag {
  color: var(--home-muted, #666b75);
  font-size: 12px;
}

.exploration-demo { text-decoration-color: #b3b6be; text-underline-offset: 4px; }
.exploration-demo:hover { color: var(--home-blue, #2949ed); text-decoration-color: currentColor; }

.exploration-description {
  grid-column: 1 / -1;
  margin: 0 0 5px;
  color: var(--home-muted, #666b75);
  font-size: 14px;
  line-height: 1.6;
}

.personal-note {
  display: grid;
  grid-template-columns: 1fr 1.7fr;
  gap: 84px;
  padding-block: 35px 58px;
  border-top: 1px solid var(--home-line, #d8dbdf);
}

.personal-note .section-kicker {
  padding-top: 5px;
}

.personal-note p {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
}

.personal-note p > span {
  display: block;
  color: var(--home-muted, #666b75);
}

.contact-section {
  --home-focus: #fff;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding-top: 55px;
  background: var(--home-blue, #2949ed);
  color: #fff;
}

/* Same blueprint grid as the hero poster, so the page opens and closes on one motif. */
.contact-section::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image:
    linear-gradient(rgb(255 255 255 / .08) 1px, transparent 1px),
    linear-gradient(90deg, rgb(255 255 255 / .08) 1px, transparent 1px);
  background-size: 28px 28px;
  content: '';
  -webkit-mask-image: radial-gradient(ellipse 60% 80% at 85% 10%, #000 10%, transparent 70%);
  mask-image: radial-gradient(ellipse 60% 80% at 85% 10%, #000 10%, transparent 70%);
}

.contact-kicker {
  color: #d8dfff;
}

.contact-main {
  display: grid;
  grid-template-columns: 1.08fr 1fr;
  align-items: end;
  gap: 50px;
  margin-top: 28px;
}

.contact-main h2 {
  margin: 0;
  font-size: clamp(52px, 5.3vw, 76px);
  font-weight: 500;
  line-height: 0.98;
  letter-spacing: -0.055em;
}

.contact-main h2 > span {
  color: var(--home-lime, #deef78);
}

.contact-invitation p {
  margin: 0 0 26px;
  color: #e1e6ff;
  font-size: 15px;
  line-height: 1.65;
}

.email-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  min-height: 50px;
  padding-block: 10px;
  border-bottom: 1px solid #a7b5ff;
  color: #fff;
  font-size: clamp(16px, 1.8vw, 23px);
  font-weight: 500;
  letter-spacing: -0.02em;
  text-decoration: none;
}

.email-link > span {
  overflow-wrap: anywhere;
}

.email-link > .home-icon {
  flex: 0 0 22px;
  width: 22px;
  height: 22px;
}

.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 33px;
  margin-top: 40px;
}

.contact-links a {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  min-height: 44px;
  color: #fff;
  font-size: 14px;
  text-decoration: none;
}

.contact-links a > .home-icon {
  color: #c5d0ff;
}

.site-signoff {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 40px;
  padding-block: 19px;
  border-top: 1px solid #5e78f3;
  color: #d8dfff;
  font-size: 12px;
  line-height: 1.5;
}

.site-signoff a {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  color: #fff;
  text-decoration: none;
}

summary:focus-visible,
a:focus-visible {
  outline: 2px solid var(--home-blue, #2949ed);
  outline-offset: 5px;
}

.contact-section a:focus-visible {
  outline-color: #fff;
}

@media (hover: hover) and (pointer: fine) {
  summary:hover,
  .text-link:hover {
    color: var(--home-blue, #2949ed);
  }

  .history-item summary:hover:not(:focus-visible) .history-position,
  .principle-item summary:hover:not(:focus-visible) strong {
    transform: translateX(4px);
  }

  .contact-section a:hover {
    text-decoration: underline;
    text-underline-offset: 5px;
  }

  .email-link:hover:not(:focus-visible) > .home-icon {
    transform: translate(3px, -3px);
  }
}

.email-link > .home-icon {
  transition: transform 320ms cubic-bezier(.22, 1, .36, 1);
}

.history-item summary:focus-visible .history-position,
.principle-item summary:focus-visible strong,
.email-link:focus-visible > .home-icon {
  transform: none;
  transition: none;
}

@media (prefers-reduced-motion: reduce) {
  details[open] > p {
    animation: none;
  }

  .expand-mark::after,
  .history-position,
  .principle-item strong,
  .email-link > .home-icon {
    transition: none;
  }
}

@media (max-width: 1040px) {
  .details-section,
  .personal-note {
    grid-template-columns: 1fr 1.7fr;
    gap: 45px;
  }

  .working-notes {
    gap: 48px;
  }

  .history-item summary {
    grid-template-columns: 90px 1fr 12px;
    gap: 15px;
  }

  .history-item > p {
    padding-left: 105px;
  }

  .contact-main {
    gap: 40px;
  }
}

@media (max-width: 1000px) {
  .details-wrap {
    width: calc(100% - 64px);
  }
}

@media (max-width: 760px) {
  .details-wrap {
    width: calc(100% - 40px);
  }

  .details-section {
    grid-template-columns: 1fr;
    gap: 34px;
    padding-block: 48px;
  }

  h2 {
    margin-top: 16px;
    font-size: 36px;
  }

  .section-intro h2 br {
    display: none;
  }

  .section-intro > p {
    max-width: 480px;
    margin-top: 20px;
    margin-bottom: 10px;
  }

  .history-item summary {
    grid-template-columns: 95px 1fr 12px;
    gap: 14px;
    min-height: 80px;
  }

  .history-item > p {
    padding-left: 109px;
    padding-right: 26px;
  }

  .principle-item summary {
    min-height: 70px;
  }

  .working-notes {
    grid-template-columns: 1fr;
    gap: 45px;
    padding-block: 45px;
  }

  .technology-list {
    max-width: 580px;
    margin-top: 24px;
  }

  .personal-note {
    grid-template-columns: 1fr;
    gap: 18px;
    padding-block: 32px 44px;
  }

  .personal-note p {
    font-size: 16px;
  }

  .contact-section {
    padding-top: 40px;
  }

  .contact-main {
    grid-template-columns: 1fr;
    gap: 30px;
    margin-top: 24px;
  }

  .contact-main h2 {
    font-size: clamp(48px, 10vw, 70px);
  }

  .contact-invitation p {
    margin-bottom: 15px;
  }

  .email-link {
    font-size: clamp(16px, 4.1vw, 24px);
  }

  .contact-links {
    gap: 2px 25px;
    margin-top: 25px;
  }

  .site-signoff {
    flex-wrap: wrap;
    gap: 4px 16px;
    margin-top: 28px;
    padding-block: 18px;
  }

  .site-signoff > span:first-child {
    flex-basis: 100%;
  }
}

@media (max-width: 400px) {
  .history-item summary {
    grid-template-columns: 76px 1fr 12px;
    gap: 10px;
  }

  .history-year {
    font-size: 11px;
  }

  .history-position strong {
    font-size: 15px;
  }

  .history-item > p {
    padding-left: 0;
  }

  .principle-item summary {
    grid-template-columns: 22px 1fr 12px;
    gap: 12px;
  }

  .principle-item strong {
    font-size: 17px;
  }

  .principle-item > p {
    padding-left: 34px;
  }
}
</style>
