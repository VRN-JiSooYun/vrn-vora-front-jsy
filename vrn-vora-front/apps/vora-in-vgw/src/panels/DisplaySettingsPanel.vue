<script setup lang="ts">
import { PanelBase, PanelSection } from '@vrn-vora-front/components-base'
</script>

<template>
  <PanelBase title="Display Settings">
    <PanelSection title="PROJECTION">
      <label>
        <input
          type="radio"
          name="preset"
          value="Orthographic"
          checked
        />
        Orthographic
      </label>

      <br />

      <label>
        <input
          type="radio"
          name="preset"
          value="Perspective"
          checked
        />
        Perspective"
      </label>

      <br />

      <label>
        POV
        <input
          type="number"
          class="bg-white"
          value="0.5"
        />
      </label>
    </PanelSection>

    <PanelSection title="Label">
      <div>
        <label class="block mb-2">
          Type
          <select class="bg-white">
            <option
              value="atom"
              selected
            >
              Atom
            </option>
            <option value="molecule">Molecule</option>
            <option value="residue">Residue</option>
          </select>
        </label>
      </div>
      <div>
        <label class="block mb-2">
          Value
          <select class="bg-white">
            <option value="name">Name</option>
            <option value="charge">Charge</option>
          </select>
        </label>
      </div>
    </PanelSection>
  </PanelBase>
</template>
