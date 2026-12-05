<script setup>
import { computed } from 'vue'
import { profile } from '../data/profile'
import { servicesContent } from '../data/services'
import { t, locale } from '../i18n'
import LanguageSwitcher from '../components/LanguageSwitcher.vue'

const content = computed(() => servicesContent[locale.value] ?? servicesContent.zh_CN)
</script>

<template>
  <div class="layout">
    <aside class="sidebar">
      <img class="avatar" :src="profile.avatar" :alt="t('sidebar.avatarAlt')" />

      <div class="profile-head">
        <h3 class="nickname">{{ profile.nickname }}</h3>
        <p class="alt-name">{{ profile.altName }}</p>
      </div>

      <table class="info-table">
        <tbody>
          <tr v-for="item in profile.info" :key="item.label">
            <td class="label">{{ item.label }}</td>
            <td class="value">{{ item.value }}</td>
          </tr>
        </tbody>
      </table>

      <div class="profile-block">
        <h3>{{ t('sidebar.orgsTitle') }}</h3>
        <ul class="plain-list">
          <li v-for="org in profile.orgs" :key="org">{{ org }}</li>
        </ul>
      </div>
    </aside>

    <div class="page">
      <header class="nav">
        <div class="nav-top">
          <router-link class="nav-brand" to="/">{{ t('siteTitle') }}</router-link>
          <nav class="nav-links">
            <router-link to="/">{{ t('nav.home') }}</router-link>
            <router-link to="/projects">{{ t('nav.projects') }}</router-link>
            <router-link to="/services">{{ t('nav.services') }}</router-link>
            <router-link to="/blog">{{ t('nav.blog') }}</router-link>
            <LanguageSwitcher />
          </nav>
        </div>
      </header>

      <section class="hero service-hero">
        <p class="eyebrow">{{ content.hero.eyebrow }}</p>
        <h1>{{ content.hero.title }}</h1>
        <p class="tagline">{{ content.hero.tagline }}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="mailto:kenaut1029@outlook.com">{{ content.hero.ctaPrimary }}</a>
          <router-link class="btn btn-ghost" to="/projects">{{ content.hero.ctaSecondary }}</router-link>
        </div>
      </section>

      <main id="top">
        <section class="section">
          <h2>{{ content.sections.services.title }}</h2>
          <p class="section-sub">{{ content.sections.services.sub }}</p>
          <ul class="service-grid">
            <li v-for="s in content.services" :key="s.index" class="service-card">
              <span class="service-index">{{ s.index }}</span>
              <h3>{{ s.title }}</h3>
              <p>{{ s.desc }}</p>
              <ul class="service-tags">
                <li v-for="tag in s.tags" :key="tag">{{ tag }}</li>
              </ul>
            </li>
          </ul>
        </section>

        <section class="section">
          <h2>{{ content.sections.pricing.title }}</h2>
          <p class="section-sub">{{ content.sections.pricing.sub }}</p>
          <ul class="pricing-grid">
            <li
              v-for="plan in content.pricing.plans"
              :key="plan.id"
              class="pricing-card"
              :class="{ 'is-recommended': plan.recommended }"
            >
              <span v-if="plan.recommended" class="pricing-badge">
                {{ content.pricing.recommended }}
              </span>
              <h3 class="pricing-name">{{ plan.name }}</h3>
              <p class="pricing-price">
                <span v-if="plan.prefix" class="pricing-affix">{{ plan.prefix }}</span>
                <span class="pricing-amount">{{ plan.price }}</span>
                <span v-if="plan.suffix" class="pricing-affix">{{ plan.suffix }}</span>
              </p>
              <p class="pricing-tagline">{{ plan.tagline }}</p>
              <ul class="pricing-features">
                <li v-for="feature in plan.features" :key="feature">{{ feature }}</li>
              </ul>
              <p class="pricing-scope">
                <span class="pricing-scope-label">{{ content.pricing.scopeLabel }}</span>
                {{ plan.scope }}
              </p>
            </li>
          </ul>
          <p class="pricing-note">{{ content.pricing.note }}</p>
        </section>

        <section class="section">
          <h2>{{ content.sections.process.title }}</h2>
          <p class="section-sub">{{ content.sections.process.sub }}</p>
          <ol class="process-list">
            <li v-for="(step, i) in content.processSteps" :key="step.title" class="process-step">
              <span class="process-index">{{ String(i + 1).padStart(2, '0') }}</span>
              <div>
                <h3>{{ step.title }}</h3>
                <p>{{ step.desc }}</p>
              </div>
            </li>
          </ol>
        </section>

        <section class="section">
          <h2>{{ content.sections.principles.title }}</h2>
          <p class="section-sub">{{ content.sections.principles.sub }}</p>
          <ul class="principle-grid">
            <li v-for="p in content.principles" :key="p.title" class="principle-card">
              <h3>{{ p.title }}</h3>
              <p>{{ p.desc }}</p>
            </li>
          </ul>
        </section>

        <section class="section">
          <h2>{{ content.sections.contact.title }}</h2>
          <p class="section-sub">{{ content.sections.contact.sub }}</p>
          <ul class="contact-list">
            <li>
              <a href="mailto:kenaut1029@outlook.com">kenaut1029@outlook.com</a>
            </li>
            <li>{{ t('home.qqGroup') }}: 1054456944</li>
            <li>{{ t('home.qqNumber') }}: 3976834946</li>
          </ul>
        </section>
      </main>

      <footer class="footer">
        <p>&copy; {{ new Date().getFullYear() }} kenaut</p>
      </footer>
    </div>
  </div>
</template>
