<script setup lang="ts"></script>

<template>
  <footer
    role="status"
    class="h-[22px] w-full flex flex-col text-sm bg-[#ff6500] z-[500] relative"
    style="--vscode-icon-foreground: rgba(255, 255, 255, 0.8)"
  >
    <slot></slot>

    <div
      class="absolute right-0 top-0 h-full flex items-center justify-end pr-1"
    >
      <vscode-icon
        name="bell"
        action-icon
      ></vscode-icon>
    </div>
  </footer>
</template>
