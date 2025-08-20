<script setup lang="ts">
import { ref } from 'vue'
import { PanelBase, PanelSection } from '@vrn-vora-front/components-base'
import MoleculeStructure from '../rdkit/MoleculeStructure.vue'
import ChemDraw from '../chemdraw/ChemDraw.vue'

const smiles = ref('')
</script>

<template>
  <PanelBase title="Docking">
    <PanelSection
      title="MAKE DOCKING"
      :initial="{ open: true, height: 1000 }"
    >
      <div>
        <ChemDraw
          class="w-[300px] h-[300px]"
          @smiles="smiles = $event"
        />
        <output>{{ smiles }}</output>
        <MoleculeStructure
          :id="'docking-molecule'"
          :structure="'FC1=CC(NC(C2=C(C=CN=C2)OC)=O)=CC(F)=C1OC3=CC=NC4=CC(OC)=C(C=C43)O[C@H](CO)C'"
          :svgMode="true"
          :width="350"
          :height="300"
        ></MoleculeStructure>
        <h3>Step1 : select program</h3>
        <label>
          <input
            type="radio"
            name="program"
            value="A"
            checked
          />
          A Dock
        </label>
        <label>
          <input
            type="radio"
            name="program"
            value="G"
            checked
          />
          G Dock
        </label>
      </div>

      <hr class="my-3" />

      <div>
        <h3>Step2 : select Protein</h3>

        SELECTED PROTEIN: 6LUB.pdb
      </div>
      <hr class="my-3" />
      <div>
        <h3>Step3 : Add Ligand</h3>

        <input
          type="text"
          class="bg-white"
        />
        <button class="bg-gray-400">Add</button>
      </div>
      <hr class="my-3" />
      <div>
        <h3>Step4 : Adjust Docking Box</h3>

        <div class="mb-1">
          X:
          <input
            type="number"
            class="bg-white"
            value="10"
          />
        </div>
        <div class="mb-1">
          Y:
          <input
            type="number"
            class="bg-white"
            value="10"
          />
        </div>
        <div class="mb-1">
          Z:
          <input
            type="number"
            class="bg-white"
            value="10"
          />
        </div>
      </div>
    </PanelSection>
    <PanelSection
      title="TASK QUEUES"
      :minHeight="100"
      :initial="{ open: true }"
    >
      [id: 29784]: remaining time: 2h 30m

      <br />
      [id: 29785]: remaining time: 1h 15m

      <br />

      [id: 29786]: remaining time: 45m
    </PanelSection>
    <PanelSection
      title="SERVER STATUS"
      :minHeight="100"
      :initial="{ open: true }"
    >
      Server1: busy (10 tasks in queue)
      <br />
      Server2: idle (0 tasks in queue)
      <br />
      Server3: busy (5 tasks in queue)
    </PanelSection>
  </PanelBase>
</template>
