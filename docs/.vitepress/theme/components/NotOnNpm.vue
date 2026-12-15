<script setup lang="ts">
defineProps<{ name: string; repo: string }>();
</script>

<template>
  <div class="custom-block warning not-on-npm">
    <p class="custom-block-title">Not yet on npm</p>
    <p>
      Not yet on npm; install from GitHub for now. The planned package name is <code>{{ name }}</code>.
      See <a href="#install">Install</a> for the steps, and watch
      <a :href="`https://github.com/victor-studios/${repo}`">the repository</a> for the first release.
    </p>
  </div>
</template>
