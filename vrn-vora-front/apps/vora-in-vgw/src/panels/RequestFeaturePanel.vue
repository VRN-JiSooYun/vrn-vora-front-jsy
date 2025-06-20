<script setup lang="ts">
import { PanelBase, PanelSection } from '@vrn-vora-front/components-base'
</script>

<template>
  <PanelBase title="Request Feature">
    <PanelSection title="REQUEST FEATURE">
      <form @submit.prevent>
        <div style="margin-bottom: 1rem">
          <label for="feature-title">Feature 제목</label>
          <input
            id="feature-title"
            type="text"
            placeholder="예: 다크 모드 지원"
            style="width: 100%; padding: 0.5rem; margin-top: 0.25rem"
          />
        </div>
        <div style="margin-bottom: 1rem">
          <label for="feature-desc">설명</label>
          <textarea
            id="feature-desc"
            placeholder="원하는 기능에 대한 설명을 입력해주세요."
            rows="4"
            style="width: 100%; padding: 0.5rem; margin-top: 0.25rem"
          ></textarea>
        </div>
        <button
          type="submit"
          class="bg-blue-500 text-white rounded hover:bg-blue-600"
          style="padding: 0.5rem 1rem"
        >
          요청하기
        </button>
      </form>
    </PanelSection>
    <PanelSection title="KANBAN BOARD">
      <img
        src="https://images.squarespace-cdn.com/content/v1/62460a56418af8236d4f3fee/13b53dd7-47d5-479e-90c6-c30d1c7b9bc4/PI+Planning+Template+Mockup+%E2%80%93+1.png?format=1000w"
      />
    </PanelSection>
  </PanelBase>
</template>
