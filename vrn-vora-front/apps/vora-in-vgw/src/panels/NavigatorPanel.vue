<script setup lang="ts">
import { IconButton, Panel } from '@vrn-vora-front/components-base'
</script>

<template>
  <!-- <PanelBase
    class="w-full h-full flex flex-col overflow-y-auto"
    title="Navigator"
  > -->
  <Panel.WBase title="Navigator">
    <Panel.WSection title="ENTRY LIST">
      <div class="px-2 py-1">
        <input
          type="checkbox"
          checked
        />
        <span> 6LUB.pdb </span>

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
    </Panel.WSection>
    <Panel.WSection title="ENTITIES">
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
    </Panel.WSection>
    <Panel.WSection title="MAGO">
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
    </Panel.WSection>
  </Panel.WBase>
  <!-- </PanelBase> -->
</template>
