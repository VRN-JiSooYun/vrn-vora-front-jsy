<script setup lang="ts">
import type { Row } from './StructureListItemMaker'
import { ref, useTemplateRef } from 'vue'
import { autoUpdate, useFloating } from '@floating-ui/vue'
import { onClickOutside } from '@vueuse/core'
import {
  CustomIcon,
  IconButton,
  IconifyIcon,
} from '@vrn-vora-front/components-base'

const props = defineProps<{
  row: Row
}>()

const reference = useTemplateRef('row')
const floating = useTemplateRef('contextmenu')
onClickOutside(floating, () => {
  isFloatingOpened.value = false
})
const { floatingStyles } = useFloating(reference, floating, {
  placement: 'right-start',
  whileElementsMounted: autoUpdate,
})

const isFloatingOpened = ref(false)

function toggleCollapsed() {
  if (props.row.type === 'entry') {
    props.row.entry.toggleCollapsed()
  }
}
</script>

<template>
  <div
    ref="row"
    class="group/row text-xs px-2 py-[1px] flex items-center justify-between"
  >
    <div class="flex items-center">
      <input
        v-if="row.type !== 'atom'"
        type="checkbox"
        :checked="row.isVisible"
        @click="console.log('toggle visibility', row.id)"
      />
      <input
        v-else
        type="checkbox"
        class="invisible"
      />

      <IconifyIcon
        v-if="row.type !== 'atom'"
        collection="codicon"
        :name="row.isCollapsed ? 'chevron-right' : 'chevron-down'"
        class="text-gray-900 hover:cursor-pointer"
        :class="{
          'ml-[4px]': row.type === 'entry',
          'ml-[10px]': row.type === 'entity',
          'ml-[16px]': row.type === 'chain',
          'ml-[22px]': row.type === 'residue',
        }"
        @click="toggleCollapsed"
      />
      <IconifyIcon
        v-else
        collection="codicon"
        name="chevron-down"
        class="text-gray-900 invisible ml-[28px]"
      />

      <template v-if="row.type === 'entry'">
        <IconifyIcon
          collection="bi"
          name="box"
          class="text-white mx-1"
        />
        <span>
          {{ row.entry.data.obj!.label }}
        </span>
      </template>
      <template v-else-if="row.type === 'entity'">
        <IconifyIcon
          collection="bi"
          name="box"
          class="text-white mx-1"
        />
        <span
          :title="`Chain: ${row.entity.chains.keys().toArray().sort().join(', ')}`"
        >
          {{ row.entity.component.cell?.obj?.label }}
        </span>
      </template>
      <template v-else-if="row.type === 'chain'">
        <IconifyIcon
          collection="mdi"
          name="link-variant"
          class="text-white mx-1"
        />
        <span
          :title="`Residues ${row.chain.component.data?.atomicResidueCount} | Elements ${row.chain.component.data?.elementCount}`"
        >
          {{ `Chain ${row.chain.chain}` }}
        </span>
      </template>
      <template v-else-if="row.type === 'residue'">
        <CustomIcon
          name="residue"
          width="16px"
          class="mx-1"
        />
        <span :title="`Elements ${row.residue.component.data?.elementCount}`">
          {{
            `${row.residue.residue.chain}: ${row.residue.residue.labelCompId} ${row.residue.residue.authSeqId}`
          }}
        </span>
      </template>
      <template v-else-if="row.type === 'atom'">
        <IconifyIcon
          collection="mdi"
          name="atom"
          class="text-white mx-1"
        />
        <span>
          {{ row.label }}
        </span>
      </template>
    </div>

    <IconButton
      category="mdi"
      name="dots-vertical"
      preset="default"
      class="text-gray-600 invisible group-hover/row:visible"
      @click="isFloatingOpened = !isFloatingOpened"
    />
  </div>

  <div
    v-if="isFloatingOpened"
    ref="contextmenu"
    class="bg-white border border-gray-300 rounded shadow-lg p-1 text-base"
    :style="floatingStyles"
  >
    안뇽하세용
  </div>
</template>
