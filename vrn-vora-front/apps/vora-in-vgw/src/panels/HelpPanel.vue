<script setup lang="ts">
import { PanelCollapsible } from '@vrn-vora-front/components-base'

const window = globalThis
</script>

<template>
  <div>
    <PanelCollapsible title="BASIC FEATURES">
      <ul style="list-style-type: disc; padding-left: 1.5em; margin-bottom: 0">
        <li style="margin-bottom: 0.5em">3D molecular visualization</li>
        <li style="margin-bottom: 0.5em">Structure editing and building</li>
        <li style="margin-bottom: 0.5em">Energy minimization</li>
        <li style="margin-bottom: 0.5em">Molecular mechanics and dynamics</li>
        <li style="margin-bottom: 0.5em">
          File import/export (various formats)
        </li>
        <li style="margin-bottom: 0.5em">
          Measurement tools (distances, angles, torsions)
        </li>
        <li style="margin-bottom: 0.5em">Rendering and image export</li>
        <li>Selection and labeling of atoms/residues</li>
      </ul>
    </PanelCollapsible>
    <PanelCollapsible title="AI FEATURES">
      <ul style="list-style-type: disc; padding-left: 1.5em; margin-bottom: 0">
        <li style="margin-bottom: 0.5em">AI-driven structure prediction</li>
        <li style="margin-bottom: 0.5em">Automated docking simulations</li>
        <li style="margin-bottom: 0.5em">
          Machine learning for property prediction
        </li>
        <li style="margin-bottom: 0.5em">AI-assisted molecular design</li>
        <li>Predictive modeling of interactions</li>
      </ul>
    </PanelCollapsible>
    <PanelCollapsible title="CAMERA CONTROLS">
      <ul style="list-style-type: disc; padding-left: 1.5em; margin-bottom: 0">
        <li style="margin-bottom: 0.5em">
          <b>Rotate:</b> Left mouse button drag
        </li>
        <li style="margin-bottom: 0.5em">
          <b>Pan:</b> Right mouse button drag or Shift + Left mouse button drag
        </li>
        <li style="margin-bottom: 0.5em"><b>Zoom:</b> Mouse wheel scroll</li>
        <li><b>Reset view:</b> Double-click on the background</li>
      </ul>
    </PanelCollapsible>
    <PanelCollapsible title="CALL">
      <button
        type="button"
        class="bg-blue-500 text-white rounded hover:bg-blue-600 block mb-5"
        style="padding: 0.5rem 1rem; margin-right: 0.5rem"
        @click="
          window.open(
            'https://mail.google.com/chat/u/0/#chat/space/AAQA_muGMZA',
            '_blank',
          )
        "
      >
        CALL JUHO(VORAmol Developer)
      </button>
      <button
        type="button"
        class="bg-blue-500 text-white rounded hover:bg-blue-600 block mb-5"
        style="padding: 0.5rem 1rem; margin-right: 0.5rem"
      >
        CALL JUNGYU(VORA Creator)
      </button>
      <button
        type="button"
        class="bg-blue-500 text-white rounded hover:bg-blue-600 block mb-5"
        style="padding: 0.5rem 1rem; margin-right: 0.5rem"
      >
        CALL DOHYUN(VORA AI Researcher)
      </button>
    </PanelCollapsible>
  </div>
</template>
