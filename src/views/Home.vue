<script setup>
import { ref } from 'vue'
import { featuredProjects } from '../data/projects'
import { activity } from '../data/activity'
import { githubStats } from '../data/githubStats'
import { profile } from '../data/profile'
import { t } from '../i18n'
import LanguageSwitcher from '../components/LanguageSwitcher.vue'

const links = [
  { name: 'GitHub', url: 'https://github.com/kenaut' },
  { name: 'Bilibili', url: 'https://space.bilibili.com/1143704671' },
  { name: 'YouTube', url: 'https://www.youtube.com/@kenaut-q9e' },
]

const copyContacts = [
  { key: 'group', labelKey: 'home.qqGroup', value: '1054456944' },
  { key: 'number', labelKey: 'home.qqNumber', value: '3976834946' },
]
const copiedKey = ref('')
let copyTimer

async function copyContact(item) {
  let ok = false
  try {
    await navigator.clipboard.writeText(item.value)
    ok = true
  } catch {
    ok = fallbackCopy(item.value)
  }
  if (!ok) return
  copiedKey.value = item.key
  clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copiedKey.value = ''
  }, 1600)
}

function fallbackCopy(value) {
  const el = document.createElement('textarea')
  el.value = value
  el.setAttribute('readonly', '')
  el.style.position = 'fixed'
  el.style.opacity = '0'
  document.body.appendChild(el)
  el.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  el.remove()
  return ok
}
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

      <section class="hero">
        <h1>{{ profile.nickname }}</h1>
        <p class="tagline">{{ t('home.tagline') }}</p>
        <div class="social">
          <a
            v-for="l in links"
            :key="l.name"
            :href="l.url"
            target="_blank"
            rel="noopener"
            >{{ l.name }}</a
          >
        </div>

        <div class="github-stats">
          <div class="github-stat">
            <span class="github-stat-value">{{ githubStats.repos ?? '—' }}</span>
            <span class="github-stat-label">{{ t('home.statsRepos') }}</span>
          </div>
          <div class="github-stat">
            <span class="github-stat-value">{{ githubStats.issues ?? '—' }}</span>
            <span class="github-stat-label">{{ t('home.statsIssues') }}</span>
          </div>
          <div class="github-stat">
            <span class="github-stat-value">{{ githubStats.prs ?? '—' }}</span>
            <span class="github-stat-label">{{ t('home.statsPrs') }}</span>
          </div>
          <div class="github-stat">
            <span class="github-stat-value">{{ githubStats.merged ?? '—' }}</span>
            <span class="github-stat-label">{{ t('home.statsMerged') }}</span>
          </div>
        </div>
      </section>

      <main id="top">
        <section class="section activity">
          <h2 class="activity-title">{{ t('home.activityTitle') }}</h2>
          <p class="section-sub">{{ t('home.activitySub') }}</p>
          <ul class="activity-list">
            <li v-for="a in activity" :key="a.repo" class="activity-item">
              <span class="activity-dot"></span>
              <span class="activity-text">{{ a.text }}</span>
              <span class="activity-repo">{{ a.repo }}</span>
            </li>
          </ul>
        </section>

        <section id="projects" class="section">
          <h2>{{ t('home.projectsTitle') }}</h2>
          <p class="section-sub">{{ t('home.projectsSub') }}</p>
          <ul class="project-grid">
            <li v-for="p in featuredProjects" :key="p.name" class="project-card">
              <a :href="p.url" target="_blank" rel="noopener">
                <span class="project-path">{{ p.path }}</span>
                <span class="project-name">{{ p.name }}</span>
                <span class="project-desc">{{ p.desc }}</span>
                <span class="project-lang">{{ p.lang }}</span>
              </a>
            </li>
          </ul>
        </section>

        <section id="contact" class="section">
          <h2>{{ t('home.contactTitle') }}</h2>
          <p class="section-sub">{{ t('home.contactSub') }}</p>
          <ul class="contact-list">
            <li v-for="l in links" :key="l.name">
              <a :href="l.url" target="_blank" rel="noopener">{{ l.name }}</a>
            </li>
            <li>
              <a href="mailto:kenaut1029@outlook.com">kenaut1029@outlook.com</a>
            </li>
            <li v-for="item in copyContacts" :key="item.key">
              <button type="button" class="copy-qq" @click="copyContact(item)">
                <span>{{ t(item.labelKey) }}: {{ item.value }}</span>
                <span class="copy-hint">{{
                  copiedKey === item.key ? t('home.qqCopied') : t('home.qqCopy')
                }}</span>
              </button>
            </li>
          </ul>
        </section>
      </main>

      <footer class="footer">
        <p>&copy; {{ new Date().getFullYear() }} kenaut</p>
      </footer>
    </div>
  </div>
</template>
