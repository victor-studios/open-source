<script setup lang="ts">
// Netlify's open-source plan asks sites it hosts to link back to Netlify. The badge is rendered
// only when the site is built on Netlify (NETLIFY=true) or SHOW_NETLIFY_BADGE=true is set, so it
// never claims a host the site is not on. While the site is on GitHub Pages nothing is shown.
const show = __HOSTED_ON_NETLIFY__;
</script>

<template>
  <div v-if="show" class="netlify-badge">
    <a href="https://www.netlify.com" rel="noopener" target="_blank" aria-label="Powered by Netlify">
      <img
        src="https://www.netlify.com/v3/img/components/netlify-color-accent.svg"
        alt="Powered by Netlify"
        width="114"
        height="51"
        loading="lazy"
      />
    </a>
    <a class="netlify-text" href="https://www.netlify.com" rel="noopener" target="_blank">Powered by Netlify</a>
  </div>
</template>

<style scoped>
.netlify-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px 24px 32px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.netlify-text {
  color: var(--vp-c-text-2);
  text-decoration: none;
}
.netlify-text:hover {
  color: var(--vp-c-brand-1);
}
</style>
