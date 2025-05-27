<script setup lang="ts">
import { RouterView } from 'vue-router'
import { HelloWorld as HelloWorldBase } from '@vrn-vora-front/components-base'
import { HelloWorld as HelloWorldMolstar } from '@vrn-vora-front/components-molstar'
</script>

<template>
  <RouterView />
  <HelloWorldBase msg="Vite + Vue" />
  <HelloWorldMolstar msg="Vite + Vue" />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
