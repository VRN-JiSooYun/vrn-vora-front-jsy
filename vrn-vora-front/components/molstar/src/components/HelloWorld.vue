<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ msg: string }>()

const count = ref(0)
</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card border-solid border-2 border-blue-500 bg-blue-100">
    <button
      type="button"
      @click="count++"
    >
      count is {{ count }}
    </button>
    <p>
      Edit
      <code>components/HelloWorld.vue</code> to test HMR
    </p>
  </div>

  <p class="read-the-docs">
    Hello from monorepo package - @vrn-vora-front/components-molstar
  </p>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
