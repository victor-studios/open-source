<script setup lang="ts">
import { withBase } from "vitepress";
import { computed } from "vue";
import { projects } from "../../projects";

const props = defineProps<{ filter?: "focus" | "other" | "all" }>();

const list = computed(() => {
  if (props.filter === "focus") return projects.filter((p) => p.focus);
  if (props.filter === "other") return projects.filter((p) => !p.focus);
  return projects;
});
</script>

<template>
  <div class="project-grid">
    <article v-for="p in list" :key="p.name" class="project-card" :class="{ focus: p.focus }">
      <header>
        <a class="project-name" :href="withBase(`/packages/${p.name}`)">{{ p.name }}</a>
        <span v-if="p.focus" class="project-flag">Focus</span>
      </header>
      <p class="project-summary">{{ p.summary }}</p>
      <footer>
        <span class="project-meta">{{ p.languages }} · {{ p.licence }}</span>
        <span class="project-links">
          <a :href="withBase(`/packages/${p.name}`)">Docs</a>
          <a :href="`https://github.com/victor-studios/${p.name}`" rel="noopener">GitHub</a>
        </span>
      </footer>
    </article>
  </div>
</template>

<style scoped>
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
  margin: 24px 0;
}
.project-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 22px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  transition: border-color 0.2s;
}
.project-card:hover {
  border-color: var(--vp-c-brand-2);
}
.project-card.focus {
  border-color: var(--vp-c-brand-soft);
  background: linear-gradient(180deg, var(--vp-c-brand-soft) 0%, var(--vp-c-bg-soft) 70%);
}
.project-card header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.project-name {
  font-family: var(--vp-font-family-mono);
  font-weight: 600;
  font-size: 15px;
  color: var(--vp-c-text-1);
  text-decoration: none;
}
.project-name:hover {
  color: var(--vp-c-brand-1);
}
.project-flag {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
  border: 1px solid var(--vp-c-brand-2);
  border-radius: 999px;
  padding: 1px 8px;
}
.project-summary {
  margin: 0;
  flex: 1;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.project-card footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 13px;
}
.project-meta {
  color: var(--vp-c-text-3);
}
.project-links {
  display: flex;
  gap: 14px;
}
.project-links a {
  font-weight: 500;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}
.project-links a:hover {
  text-decoration: underline;
}
</style>
