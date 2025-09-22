<template>
  <footer
    role="status"
    class="h-[22px] w-full flex flex-row justify-between bg-[#ff6500] z-[500] relative px-1"
  >
    <div class="h-full flex flex-row items-center gap-2">
      <slot name="left"></slot>
    </div>

    <div class="h-full flex flex-row items-center">
      <slot name="right"></slot>
    </div>
  </footer>
</template>
