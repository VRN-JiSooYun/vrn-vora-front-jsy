<script setup lang="ts">
import { IconButton } from '@vrn-vora-front/components-base'
import Dialog from '../dialog/Dialog.vue'
import type { useDialog } from '../dialog/useDialog'

defineProps<{
  dialog: ReturnType<typeof useDialog<string, unknown, unknown>>
}>()
</script>

<template>
  <Dialog
    title="Contributors"
    :dialog="dialog"
  >
    <div
      class="p-4 pb-8 max-h-[70vh] w-[80vw] max-w-[500px] flex flex-col gap-3"
    >
      <h1 class="text-center font-bold text-xl">
        Voronoi MediChem 여러분을 위해 만들었습니다
      </h1>

      <hr />

      <h2>수리응용2팀으로부터</h2>

      <div>
        <h3 class="font-semibold">개발</h3>
        <ul>
          <li class="flex flex-row items-center">
            김주호: v2
            <a
              href="mailto:kimjuho@voronoi.io?subject=VORA%20Feedback"
              target="_blank"
              class="ml-1"
            >
              <IconButton
                preset="default"
                category="codicon"
                name="mail"
                class="text-gray-600!"
              />
            </a>
          </li>
          <li class="flex flex-row items-center">
            이준규: v1
            <a
              href="mailto:junkyulee@voronoi.io?subject=VORA%20Feedback"
              target="_blank"
              class="ml-1"
            >
              <IconButton
                preset="default"
                category="codicon"
                name="mail"
                class="text-gray-600!"
              />
            </a>
          </li>
          <li class="flex flex-row items-center">
            김도현: Docking, Superpose
            <a
              href="mailto:dohyeonkim@voronoi.io?subject=VORA%20Feedback"
              target="_blank"
              class="ml-1"
            >
              <IconButton
                preset="default"
                category="codicon"
                name="mail"
                class="text-gray-600!"
              />
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="font-semibold">기획 검토 테스트</h3>
        <ul>
          <li>박창인</li>
          <li>손민경</li>
          <li>전정석</li>
        </ul>
      </div>
    </div>
  </Dialog>
</template>
