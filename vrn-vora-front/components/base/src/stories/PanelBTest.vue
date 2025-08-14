<script setup lang="ts">
import PanelBBase from '../components/PanelB/PanelBBase.vue'
import PanelBSection from '../components/PanelB/PanelBSection.vue'
</script>

<template>
  <div class="w-[300px] h-[800px] bg-white resize-y">
    <PanelBBase title="Panel B Test">
      <PanelBSection
        title="1st section"
        :initial="{ open: true, height: 120 }"
      >
        하룰랄랄 궁전으로 가고싶어
      </PanelBSection>
      <PanelBSection
        title="2nd section"
        :minHeight="30"
        :initial="{ open: true, height: 300 }"
      >
        오예 ㅁ냐ㅐ덜내ㅑㄷ런 ㄴ댜ㅐ러내댤
      </PanelBSection>
      <PanelBSection
        title="3rd section"
        :initial="{ height: 450 }"
      >
        냐대러 ㄴ댜ㅐ러 ㄴ대ㅑ러 ㄴ댜ㅐ러 냐대러 ㄴ댜ㅐ러
      </PanelBSection>
      <PanelBSection title="4th section">
        내ㅑㄷ러 ㄴ댜ㅐ러 ㄴ대ㅑ러
      </PanelBSection>
      <PanelBSection title="5th section">
        ㅑㅐㅓㅐㅑ ㅑㅐㅓㅐㅑ ㅓㅑㅐㅓㅑㅓ ㅑㅐㅓㅐㅑㅓ
      </PanelBSection>
    </PanelBBase>
  </div>
</template>
