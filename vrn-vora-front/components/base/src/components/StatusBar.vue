<template>
  <footer
    role="status"
    class="h-[22px] w-full flex flex-row justify-between bg-[#ff6500] z-[500] relative"
  >
    <div class="h-full flex flex-row items-center gap-2">
      <slot name="left"></slot>
    </div>

    <div class="h-full flex flex-row items-center mr-1">
      <slot name="right"></slot>
    </div>
  </footer>
</template>
