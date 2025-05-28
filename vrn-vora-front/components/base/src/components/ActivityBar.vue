<script setup lang="ts"></script>

<template>
  <header class="flex flex-col w-full">
    <div class="h-8 bg-red-500">
      <slot name="main"></slot>
    </div>
    <div class="h-6 bg-blue-200">
      <slot name="sub1"></slot>
    </div>
    <div class="h-6 bg-indigo-500">
      <slot name="sub2"></slot>
    </div>
  </header>
</template>
