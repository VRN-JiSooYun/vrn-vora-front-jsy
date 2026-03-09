<script setup lang="ts">
import { ButtonGroup, IconButton } from '@vrn-vora-front/components-base'

function openInquiry() {
  window.open('/inquiry/inquiries?page=vde', '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <ButtonGroup>
    <IconButton
      preset="toolbar"
      category="string"
      name="Inquire"
      class="w-auto px-2 noto-sans-kr text-[13px] font-extrabold"
      title="Inquire"
      @click="openInquiry"
    />
  </ButtonGroup>
</template>
