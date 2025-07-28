import { Unit } from 'molstar/lib/mol-model/structure'
import type { Structure, Component, Residue, Element } from '../../../types'
import type { VoraMolstar } from '../../../VoraMolstar'
import { proteinWithChain } from './query'
import { VoraProteinResidueComponent } from './VoraProteinResidueComponent'
import { ProteinCartoonProps } from './representation'

export class VoraProteinChainComponent {
  static async create(vm: VoraMolstar, structure: Structure, chain: string) {
    const component = new VoraProteinChainComponent(vm)
    await component.#initialize(structure, chain)
    return component.component == null ? undefined : component
  }

  readonly residues!: VoraProteinResidueComponent[]
  readonly chain!: string
  readonly component!: Component
  readonly #vm: VoraMolstar

  get #residues() {
    const data = this.component.data!
    const model = data.model
    const unit = data.units[0]! as Unit.Atomic
    const elements = unit.elements as unknown as Int32Array

    const residues: Residue[] = Map.groupBy(
      elements.values().map((eIdx) => ({
        rIdx: unit.residueIndex[eIdx],
        eIdx,
        lAtomId: model.atomicHierarchy.atoms.label_atom_id.value(eIdx),
      })),
      (e) => e.rIdx,
    )
      .entries()
      .map(([rIdx, elems]) => {
        const authSeqId = model.atomicHierarchy.residues.auth_seq_id.value(rIdx)
        const labelCompId = model.atomicHierarchy.atoms.label_comp_id.value(
          elems[0].eIdx,
        )

        const elements: Element[] = elems
          .sort((a, b) => a.eIdx - b.eIdx)
          .map((e) => ({
            index: e.eIdx,
            labelAtomId: e.lAtomId,
          }))

        return {
          index: rIdx,
          chain: this.chain,
          authSeqId,
          labelCompId,
          elements,
        }
      })
      .toArray()

    return residues
  }

  private constructor(vm: VoraMolstar) {
    this.#vm = vm
  }

  async #initialize(structure: Structure, chain: string) {
    const query = proteinWithChain(chain)
    const component =
      await this.#vm.plugin.builders.structure.tryCreateComponentFromSelection(
        structure,
        query,
        query.label,
        undefined, // params
      )

    // @ts-expect-error asyncronous component creation
    this.chain = chain
    // @ts-expect-error asyncronous component creation
    this.component = component

    if (this.component == null) return

    const residues = await Promise.all(
      this.#residues.map((residue) =>
        VoraProteinResidueComponent.create(this.#vm, this.component, residue),
      ),
    )

    // @ts-expect-error asyncronous component creation
    this.residues = residues
  }

  addDefaultRepr() {
    this.#vm.plugin.builders.structure.representation.addRepresentation(
      this.component,
      ProteinCartoonProps,
      { tag: 'protein' },
    )
  }
}
