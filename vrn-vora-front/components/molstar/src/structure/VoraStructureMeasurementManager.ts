import type { VoraMolstar } from '../VoraMolstar'
import type { StructureElement } from 'molstar/lib/mol-model/structure'

// molstar/lib/mol-plugin-state/manager/structure/measurement.d.ts
// SelectionEntry.Selection = StructureElement.Loci
// this.#plugin.managers.structure.selection.additionsHistory = StructureSelectionHistoryEntry[]

export class VoraStructureMeasurementManager {
  readonly wrapper: VoraMolstar

  get #plugin() {
    return this.wrapper.plugin
  }

  constructor(wrapper: VoraMolstar) {
    this.wrapper = wrapper
  }

  measureDistance(loci1: StructureElement.Loci, loci2: StructureElement.Loci) {
    return this.#plugin.managers.structure.measurement.addDistance(
      loci1,
      loci2,
      // options
    )

    // setTimeout(() => {
    //   console.log(
    //     'after-entries',
    //     this.#plugin.managers.structure.selection.entries,
    //   )
    //   console.log(
    //     'after-history',
    //     this.#plugin.managers.structure.selection.additionsHistory,
    //   )
    // }, 1000)
  }

  measureAngle(
    loci1: StructureElement.Loci,
    loci2: StructureElement.Loci,
    loci3: StructureElement.Loci,
  ) {
    return this.#plugin.managers.structure.measurement.addAngle(
      loci1,
      loci2,
      loci3,
      // options
    )
  }

  measureDihedral(
    loci1: StructureElement.Loci,
    loci2: StructureElement.Loci,
    loci3: StructureElement.Loci,
    loci4: StructureElement.Loci,
  ) {
    return this.#plugin.managers.structure.measurement.addDihedral(
      loci1,
      loci2,
      loci3,
      loci4,
      // options
    )
  }

  addLabel(loci: StructureElement.Loci) {
    return this.#plugin.managers.structure.measurement.addLabel(loci)
  }

  /**
   * 선택된 항목들을 모두 모아서(selection.entries에서)
   * 각 항목의 selection 속성을 배열(locis)에 담고
   * 이 배열을 addOrientation 함수에 넘겨서 Orientation(방향성) 측정 기능을 실행
   *
   * 화면상으로는 상자가 생성됨
   */
  addOrientation(locis: StructureElement.Loci[]) {
    return this.#plugin.managers.structure.measurement.addOrientation(locis)
  }
}
