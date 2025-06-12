<script setup lang="ts">
const startMenus: {
  icon: string
  label: string
  action: () => void
  disabled?: boolean
}[] = [
  {
    icon: 'file-media',
    label: 'Open File...',
    action: () => {},
  },
  {
    icon: 'go-to-file',
    label: 'Open Session...',
    action: () => {},
  },
  // {
  //   icon: 'cloud-download',
  //   label: 'Open Lab from Cloud...',
  //   disabled: true,
  //   action: () => { },
  // }
]

const Walkthroughs: {
  icon: string
  label: string
  action: () => void
  disabled?: boolean
}[] = [
  {
    icon: 'lightbulb',
    label: 'Get Started with Session',
    action: () => {},
  },
  {
    icon: 'lightbulb-sparkle',
    label: 'Get Started with Docking',
    action: () => {},
  },
]
</script>

<template>
  <div
    class="w-full h-full bg-linear-to-r/srgb from-[#000000]/75 to-gray-900/75 inset-shadow-sm/50 inset-shadow-black/50 content-center"
  >
    <div
      class="pl-[50px] flex flex-col items-start justify-center h-full gap-[24px]"
    >
      <div>
        <h1 class="hubot-sans text-5xl text-white font-bold">VORA</h1>
        <p class="text-gray-400">Voronoi Molecular Modeling Software</p>
      </div>

      <div>
        <h2 class="text-white text-2xl mb-1.5">Start</h2>
        <ul class="flex flex-col gap-2">
          <li
            v-for="(menu, index) in startMenus"
            :key="index"
          >
            <button
              type="button"
              class="flex flex-row items-center cursor-pointer not-disabled:text-[#ff6500] hover:not-disabled:text-white disabled:cursor-not-allowed disabled:text-gray-400"
              :disabled="menu.disabled"
              @click="menu.action"
            >
              <span
                class="codicon mr-2 text-[22px]!"
                :class="`codicon-${menu.icon}`"
              ></span>
              <span>{{ menu.label }}</span>
            </button>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="text-white text-2xl mb-1.5">Recent</h2>
        <ul class="flex flex-col gap-2">
          <li>
            <span class="text-gray-300">
              You have no recent Sessions,
              <button
                type="button"
                class="cursor-pointer text-[#ff6500] hover:text-white"
              >
                open a session
              </button>
              to start.
            </span>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="text-white text-2xl mb-1.5">Walkthroughs</h2>
        <ul class="w-full flex flex-col items-start gap-2">
          <li
            v-for="(walkthrough, index) in Walkthroughs"
            :key="index"
            class="w-full"
          >
            <button
              type="button"
              :disabled="walkthrough.disabled"
              class="py-3 pl-4 pr-7 w-full bg-gray-600 rounded-md flex flex-row items-center cursor-pointer text-white hover:bg-gray-500"
              @click="walkthrough.action"
            >
              <span
                class="codicon mr-2"
                :class="`codicon-${walkthrough.icon}`"
              ></span>
              <span>{{ walkthrough.label }}</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
