<script setup lang="ts">
import {
  IconButton,
  PanelBase,
  PanelSection,
} from '@vrn-vora-front/components-base'
import { useVoraMolstar } from '../stores/VoraMolstar'
import { computed, watchEffect } from 'vue'

const vm$ = useVoraMolstar()

const entr = computed(() => vm$.vm?.managers.structure.reactive.entries)

watchEffect(() => {
  console.log('Structure entries:', entr.value)
})
</script>

<template>
  <PanelBase title="Navigator">
    <PanelSection title="ENTRY LIST">
      <div class="px-2 py-1">
        <input
          type="checkbox"
          checked
        />
        <span> 6LUB.pdb </span>

        <div
          v-for="e in entr"
          :key="e[0]"
        >
          {{ e }} proteins
        </div>

        <IconButton
          preset="default"
          category="codicon"
          name="eye"
          class="float-right"
        />
      </div>
      <div class="px-2 py-1">
        <input
          type="checkbox"
          checked
        />
        <span> 3HER.pdb </span>

        <IconButton
          preset="default"
          category="codicon"
          name="eye"
          class="float-right"
        />
      </div>
      <div class="px-2 py-1">
        <input
          type="checkbox"
          checked
        />
        <span> 2BCS.pdb </span>

        <IconButton
          preset="default"
          category="codicon"
          name="eye"
          class="float-right"
        />
      </div>
    </PanelSection>
    <PanelSection title="ENTITIES">
      <div>
        <div class="font-semibold pl-1">
          <h3>6LUB.pdb</h3>

          <div class="ml-3">
            <h4>Protein</h4>

            <ul>
              <li>
                <div class="ml-3">chain A</div>
                <ul class="ml-3">
                  <li class="ml-3">GLY696</li>
                  <li class="ml-3">GLU697</li>
                  <li class="ml-3">ALA698</li>
                  <li class="ml-3">PRO699</li>
                  <li class="ml-3">ASN700</li>
                </ul>
              </li>
            </ul>
          </div>
          <div class="ml-3">
            <h4>Ligand</h4>
          </div>
          <div class="ml-3">
            <h4>Water</h4>
          </div>
        </div>
      </div>
      <div>
        <div class="font-semibold pl-1">
          <h3>6LUB.pdb</h3>

          <div class="ml-3">
            <h4>Protein</h4>

            <ul>
              <li>
                <div class="ml-3">chain A</div>
                <ul class="ml-3">
                  <li class="ml-3">GLY696</li>
                  <li class="ml-3">GLU697</li>
                  <li class="ml-3">ALA698</li>
                  <li class="ml-3">PRO699</li>
                  <li class="ml-3">ASN700</li>
                </ul>
              </li>
            </ul>
          </div>
          <div class="ml-3">
            <h4>Ligand</h4>
          </div>
          <div class="ml-3">
            <h4>Water</h4>
          </div>
        </div>
      </div>
      <div>
        <div class="font-semibold pl-1">
          <h3>6LUB.pdb</h3>

          <div class="ml-3">
            <h4>Protein</h4>

            <ul>
              <li>
                <div class="ml-3">chain A</div>
                <ul class="ml-3">
                  <li class="ml-3">GLY696</li>
                  <li class="ml-3">GLU697</li>
                  <li class="ml-3">ALA698</li>
                  <li class="ml-3">PRO699</li>
                  <li class="ml-3">ASN700</li>
                </ul>
              </li>
            </ul>
          </div>
          <div class="ml-3">
            <h4>Ligand</h4>
          </div>
          <div class="ml-3">
            <h4>Water</h4>
          </div>
        </div>
      </div>
      <div>
        <div class="font-semibold pl-1">
          <h3>6LUB.pdb</h3>

          <div class="ml-3">
            <h4>Protein</h4>

            <ul>
              <li>
                <div class="ml-3">chain A</div>
                <ul class="ml-3">
                  <li class="ml-3">GLY696</li>
                  <li class="ml-3">GLU697</li>
                  <li class="ml-3">ALA698</li>
                  <li class="ml-3">PRO699</li>
                  <li class="ml-3">ASN700</li>
                </ul>
              </li>
            </ul>
          </div>
          <div class="ml-3">
            <h4>Ligand</h4>
          </div>
          <div class="ml-3">
            <h4>Water</h4>
          </div>
        </div>
      </div>
    </PanelSection>
    <PanelSection title="MAGO">
      <div>
        <div class="font-semibold pl-1">
          <h3>6LUB.pdb</h3>

          <div class="ml-3">
            <h4>Protein</h4>

            <ul>
              <li>
                <div class="ml-3">chain A</div>
                <ul class="ml-3">
                  <li class="ml-3">GLY696</li>
                  <li class="ml-3">GLU697</li>
                  <li class="ml-3">ALA698</li>
                  <li class="ml-3">PRO699</li>
                  <li class="ml-3">ASN700</li>
                </ul>
              </li>
            </ul>
          </div>
          <div class="ml-3">
            <h4>Ligand</h4>
          </div>
          <div class="ml-3">
            <h4>Water</h4>
          </div>
        </div>
      </div>
      <div>
        <div class="font-semibold pl-1">
          <h3>6LUB.pdb</h3>

          <div class="ml-3">
            <h4>Protein</h4>

            <ul>
              <li>
                <div class="ml-3">chain A</div>
                <ul class="ml-3">
                  <li class="ml-3">GLY696</li>
                  <li class="ml-3">GLU697</li>
                  <li class="ml-3">ALA698</li>
                  <li class="ml-3">PRO699</li>
                  <li class="ml-3">ASN700</li>
                </ul>
              </li>
            </ul>
          </div>
          <div class="ml-3">
            <h4>Ligand</h4>
          </div>
          <div class="ml-3">
            <h4>Water</h4>
          </div>
        </div>
      </div>
      <div>
        <div class="font-semibold pl-1">
          <h3>6LUB.pdb</h3>

          <div class="ml-3">
            <h4>Protein</h4>

            <ul>
              <li>
                <div class="ml-3">chain A</div>
                <ul class="ml-3">
                  <li class="ml-3">GLY696</li>
                  <li class="ml-3">GLU697</li>
                  <li class="ml-3">ALA698</li>
                  <li class="ml-3">PRO699</li>
                  <li class="ml-3">ASN700</li>
                </ul>
              </li>
            </ul>
          </div>
          <div class="ml-3">
            <h4>Ligand</h4>
          </div>
          <div class="ml-3">
            <h4>Water</h4>
          </div>
        </div>
      </div>
      <div>
        <div class="font-semibold pl-1">
          <h3>6LUB.pdb</h3>

          <div class="ml-3">
            <h4>Protein</h4>

            <ul>
              <li>
                <div class="ml-3">chain A</div>
                <ul class="ml-3">
                  <li class="ml-3">GLY696</li>
                  <li class="ml-3">GLU697</li>
                  <li class="ml-3">ALA698</li>
                  <li class="ml-3">PRO699</li>
                  <li class="ml-3">ASN700</li>
                </ul>
              </li>
            </ul>
          </div>
          <div class="ml-3">
            <h4>Ligand</h4>
          </div>
          <div class="ml-3">
            <h4>Water</h4>
          </div>
        </div>
      </div>
    </PanelSection>
  </PanelBase>
</template>
