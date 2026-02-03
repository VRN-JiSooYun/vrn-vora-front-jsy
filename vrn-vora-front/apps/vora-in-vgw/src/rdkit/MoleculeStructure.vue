<script setup lang="ts">
import {
  nextTick,
  onMounted,
  onUpdated,
  reactive,
  ref,
  useId,
  watch,
} from 'vue'
import { rdkit } from './rdkit'
import type { JSMol } from '@rdkit/rdkit'

const props = withDefaults(
  defineProps<{
    structure: string // required
    className?: string // default: '',
    svgMode?: boolean // default: false
    width?: number // default: 250
    height?: number // default: 200
    subStructure?: string // default: ''
    extraDetails?: Record<string, any> // default: {}
    drawingDelay?: number // default: undefined
  }>(),
  {
    className: '',
    svgMode: false,
    width: 250,
    height: 200,
    subStructure: '',
    // @ts-expect-error strict typescript checking
    extraDetails: {} as Record<string, any>,
    drawingDelay: undefined,
  },
)
const canvasId = useId()

// RDKit state reporting values
const rdkitLoaded = ref(false)
const rdkitError = ref(false)

// Molecule state values
const wasCalled = ref(false)
// https://www.rdkitjs.com/#drawing-molecules-all-options
const molDetails = reactive({
  width: props.width,
  height: props.height,
  bondLineWidth: 1,
  addStereoAnnotation: true,
  minFontSize: 8,
  annotationFontScale: 1.2,
  ...props.extraDetails,
})
const svg = ref('')

/**
 * Validate the molecule
 */
function isValid(m: JSMol | null) {
  return !!m
}

/**
 * Validate the string representation of the molecule
 */
function isValidMolString(s: string) {
  const mol = rdkit.get_mol(s || 'invalid')
  const isValidMol = isValid(mol)
  mol?.delete()

  return isValidMol
}

/**
 * Get highlight details for molecule
 */
function getMolDetails(mol: JSMol | null, qmol: JSMol | null) {
  if (isValid(mol) && isValid(qmol)) {
    // get substructure highlight details
    const details = JSON.parse(mol?.get_substruct_matches(qmol as JSMol) || '')
    // reduce the list of objects to a single list object with all atoms and bonds
    const detailsMerged: { atoms: number[]; bonds: number[] } = details
      ? details.reduce(
          (
            acc: { atoms: number[]; bonds: number[] },
            { atoms, bonds }: { atoms: number[]; bonds: number[] },
          ) => ({
            atoms: [...acc.atoms, ...atoms],
            bonds: [...acc.bonds, ...bonds],
          }),
          { atoms: [], bonds: [] },
        )
      : details

    return JSON.stringify({
      ...molDetails,
      ...(props.extraDetails || {}),
      ...detailsMerged,
    })
  } else {
    // if one of the molecules are not valid, return no highlight details
    return JSON.stringify({
      ...molDetails,
      ...(props.extraDetails || {}),
    })
  }
}

/**
 * Draw the molecule to the canvas, or return set the SVG variable
 */
async function drawSVGorCanvas() {
  const mol = rdkit.get_mol(props.structure || 'invalid')
  const qmol = rdkit.get_qmol(props.subStructure || 'invalid')
  const isValidMol = isValid(mol)

  if (props.svgMode && isValidMol) {
    const svgGenerated = (mol as JSMol).get_svg_with_highlights(
      getMolDetails(mol, qmol),
    )
    svg.value = svgGenerated
  } else if (isValidMol) {
    await nextTick() // function needs to wait until canvas is rendered
    const canvas = document.getElementById(canvasId) as HTMLCanvasElement
    ;(mol as JSMol).draw_to_canvas_with_highlights(
      canvas,
      getMolDetails(mol, qmol),
    )
  }

  /**
   * Delete C++ mol objects manually
   * https://emscripten.org/docs/porting/connecting_cpp_and_javascript/embind.html#memory-management
   */
  mol?.delete()
  qmol?.delete()
}

/**
 * Calls the main drawing logic, either with a delay or without
 */
function draw() {
  if (props.drawingDelay) {
    setTimeout(() => drawSVGorCanvas(), props.drawingDelay)
  } else {
    drawSVGorCanvas()
  }
}

/**
 * Ensures draw() is only called once
 */
function drawOnce() {
  return () => {
    if (wasCalled.value === false) {
      wasCalled.value = true
      draw()
    }
  }
}

/**
 * Load molecule on component mount
 */
onMounted(() => {
  new Promise((resolve, reject) => {
    if (rdkit) {
      resolve(rdkit)
    } else {
      reject(new Error('RDKit not loaded'))
    }
  })
    .then(() => {
      rdkitLoaded.value = true
      try {
        draw()
      } catch (err) {
        console.error(err)
      }
    })
    .catch((err: unknown) => {
      console.error(err)
      rdkitError.value = true
    })
})

/**
 * Redraw molecule on component update, or props changes
 */

onUpdated(() => {
  if (!rdkitError.value && rdkitLoaded && !props.svgMode) {
    drawOnce()
  }
})

watch(props, () => draw())
</script>

<template>
  <p v-if="rdkitError">Error loading renderer</p>

  <p v-if="!rdkitLoaded">Loading renderer</p>

  <span
    v-else-if="!isValidMolString(structure)"
    :title="`Cannot render structure: ${structure}`"
  ></span>

  <div
    v-else-if="svgMode"
    :class="`molecule-structure-svg ${className}`"
    class="transition-all duration-200 ease-in-out"
    :style="{ width: props.width, height: props.height }"
    v-html="svg"
  ></div>

  <div
    v-else
    :class="`molecule-canvas-container ${className}`"
  >
    <canvas
      :id="canvasId"
      :title="structure"
      :width="width"
      :height="height"
      class="transition-all duration-200 ease-in-out"
    ></canvas>
  </div>
</template>

<style>
.molecule-structure-svg svg rect:first-of-type {
  fill: transparent !important;
}
</style>
