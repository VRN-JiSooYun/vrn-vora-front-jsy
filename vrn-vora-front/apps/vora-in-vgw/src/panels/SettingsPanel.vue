<script setup lang="ts">
import { PanelCollapsible } from '@vrn-vora-front/components-base'
</script>

<template>
  <div>
    <PanelCollapsible title="MAKE DOCKING">
      <div>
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

        SELECTED PROTEIN: 6LUB.pdb
      </div>
      <hr class="my-3" />
      <div>
        <h3>Step2 : select Protein</h3>

        SELECTED PROTEIN: 6LUB.pdb
      </div>
    </PanelCollapsible>
    <PanelCollapsible title="TASK QUEUES">
      [id: 29784]: remaining time: 2h 30m

      <br />
      [id: 29785]: remaining time: 1h 15m

      <br />

      [id: 29786]: remaining time: 45m
    </PanelCollapsible>
    <PanelCollapsible title="SERVER STATUS">
      Server1: busy (10 tasks in queue)
      <br />
      Server2: idle (0 tasks in queue)
      <br />
      Server3: busy (5 tasks in queue)
    </PanelCollapsible>
  </div>
</template>
