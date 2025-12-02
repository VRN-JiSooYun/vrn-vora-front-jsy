import { Subject } from 'rxjs'
import type { VoraMolstar } from '../VoraMolstar'
import type { InteractivityManager } from 'molstar/lib/mol-plugin-state/manager/interactivity'
import { isStructureInteractions } from '../structure/interaction/utils'
import { OrderedSet } from 'molstar/lib/mol-data/int'
import { lociLabel } from 'molstar/lib/mol-theme/label'
import type {
  Bond,
  Structure,
  StructureElement,
  Unit,
} from 'molstar/lib/mol-model/structure'
import type { ShapeGroup } from 'molstar/lib/mol-model/shape'
import type { UnitIndex } from 'molstar/lib/mol-model/structure/structure/element/util'

export class VoraInteractionHighlightLabelManager {
  readonly vm: VoraMolstar

  get #plugin() {
    return this.vm.plugin
  }

  readonly highlightLabelChanged = new Subject<HighlightLabelChangedEvent>()

  constructor(vm: VoraMolstar) {
    this.vm = vm

    this.#plugin.initialized.then(() => {
      this.#plugin.behaviors.interaction.hover.subscribe(this.#handleHover)
    })
  }

  #handleHover = (e: InteractivityManager.HoverEvent) => {
    const lh = this.#plugin.managers.interactivity.lociHighlights

    const {
      //
      current,
      position,
      //
      modifiers,
      button,
      buttons,
      page,
    } = e

    const loci = current.loci

    if (loci.kind === 'empty-loci') {
      lh.clearHighlights()
      this.highlightLabelChanged.next({ kind: loci.kind } as EmptyLabel)
      return
    }

    lh.highlightOnly(current)

    switch (loci.kind) {
      case 'element-loci':
        {
          const label = this.#createHighlightLabelOnElementLoci(loci)
          if (label) this.highlightLabelChanged.next(label)
        }
        break
      case 'bond-loci':
        {
          const label = this.#createHighlightLabelOnBondLoci(loci)
          if (label) this.highlightLabelChanged.next(label)
        }
        break

      // case 'structure-loci':
      //   break

      // // shape-related
      // case 'shape-loci':
      //   break

      case 'group-loci':
        {
          const loci = e.current.loci as ShapeGroup.Loci
          if (loci.shape.name === 'Interactions') {
            const label =
              this.#createHighlightLabelOnStructureInteractionLoci(loci)

            if (label) this.highlightLabelChanged.next(label)
          }
        }
        break

      // // volume-related
      // case 'volume-loci':
      // case 'isosurface-loci':
      // case 'cell-loci':
      // case 'segment-loci':
      //   break

      // // others
      // case 'every-loci':
      // case 'empty-loci':
      // case 'data-loci':
      default:
        break
    }
  }

  #createHighlightLabelOnElementLoci(loci: StructureElement.Loci) {
    const elements = loci.elements.flatMap((elementsPerUnit) => {
      const { indices, unit } = elementsPerUnit
      return OrderedSet.toArray(indices).map((i) => unit.elements[i]!)
    })

    const model = loci.structure.model

    const entry = this.vm.managers.structure.entries.find((entry) =>
      entry.models.some((m) => m.model.data?.id === model.id),
    )
    if (entry == null) return null

    if (elements.length > 0) {
      const eIdx = elements.at(0)!
      const rIdx = model.atomicHierarchy.residueAtomSegments.index[eIdx]!
      const cIdx = model.atomicHierarchy.chainAtomSegments.index[eIdx]!

      const formalCharge = elements.reduce((acc, currEIdx) => {
        const fc =
          model.atomicHierarchy.atoms.pdbx_formal_charge.value(currEIdx) ?? 0
        return acc + fc
      }, 0)

      return {
        kind: loci.kind,
        entryName: entry.data.cell?.obj?.label ?? '',
        chain: model.atomicHierarchy.chains.auth_asym_id.value(cIdx),
        formalCharge,
        residue: {
          labelCompId: model.atomicHierarchy.atoms.label_comp_id.value(eIdx),
          authSeqId: model.atomicHierarchy.residues.auth_seq_id.value(rIdx),
        },
        atom:
          elements.length === 1
            ? // Case A: Only one atom
              {
                id: model.atomicConformation.atomId.value(eIdx),
                typeSymbol: model.atomicHierarchy.atoms.type_symbol.value(eIdx),
                authAtomId:
                  model.atomicHierarchy.atoms.auth_atom_id.value(eIdx),
                x: model.atomicConformation.x[eIdx]!,
                y: model.atomicConformation.y[eIdx]!,
                z: model.atomicConformation.z[eIdx]!,
              }
            : // Case B: Multiple atoms
              undefined,
      } as TargetLabel
    }
  }
  #createHighlightLabelOnBondLoci(loci: Bond.Loci) {
    const [bond] = loci.bonds!
    if (bond == null) return null

    const getInfo = (index: UnitIndex, structure: Structure, unit: Unit) => {
      const model = structure.model
      const entry = this.vm.managers.structure.entries.find((entry) =>
        entry.models.some((m) => m.model.data?.id === model.id),
      )
      if (entry == null) return null

      const eIdx = unit.elements[index]!
      const rIdx = model.atomicHierarchy.residueAtomSegments.index[eIdx]!
      const cIdx = model.atomicHierarchy.chainAtomSegments.index[eIdx]!

      const entryName = entry.data.cell?.obj?.label ?? ''
      const chain = model.atomicHierarchy.chains.auth_asym_id.value(cIdx)
      const residue = {
        labelCompId: model.atomicHierarchy.atoms.label_comp_id.value(eIdx),
        authSeqId: model.atomicHierarchy.residues.auth_seq_id.value(rIdx),
      }
      const atom = {
        id: model.atomicConformation.atomId.value(eIdx),
        typeSymbol: model.atomicHierarchy.atoms.type_symbol.value(eIdx),
        authAtomId: model.atomicHierarchy.atoms.auth_atom_id.value(eIdx),
        x: model.atomicConformation.x[eIdx]!,
        y: model.atomicConformation.y[eIdx]!,
        z: model.atomicConformation.z[eIdx]!,
      }

      const formalCharge =
        model.atomicHierarchy.atoms.pdbx_formal_charge.value(eIdx)

      return {
        entryName,
        chain,
        residue,
        formalCharge,
        atom,
      }
    }

    const fst = getInfo(bond.aIndex, loci.structure, bond.aUnit)
    const snd = getInfo(bond.bIndex, loci.structure, bond.bUnit)
    if (fst == null || snd == null) return null

    return {
      kind: loci.kind,
      pair: [fst, snd].sort((a, b) => a.atom.id - b.atom.id) as [
        typeof fst,
        typeof snd,
      ],
    } as BondLabel
  }

  #createHighlightLabelOnStructureInteractionLoci(loci: ShapeGroup.Loci) {
    const g = loci.groups[0]

    if (loci.shape.name !== 'Interactions') return null
    if (!isStructureInteractions(loci.shape.sourceData)) return null
    if (g == null) return null

    const groupId = OrderedSet.start(g.ids)
    const label = loci.shape.getLabel(groupId, g.instance)
    if (label === '') return null

    const structureInteractionElement = loci.shape.sourceData.elements.at(
      OrderedSet.start(g.ids),
    )
    if (structureInteractionElement == null) return null

    const aLabel = this.#createHighlightLabelOnElementLoci(
      structureInteractionElement.a,
    )
    const bLabel = this.#createHighlightLabelOnElementLoci(
      structureInteractionElement.b,
    )
    if (aLabel == null || bLabel == null) return null

    return {
      kind: 'structure-interactions',
      pair: [aLabel, bLabel],
      info: structureInteractionElement.info,
    } as InteractionLabel
  }
}

type HighlightLabelChangedEvent =
  | EmptyLabel
  | TargetLabel
  | BondLabel
  | InteractionLabel

export type EmptyLabel = {
  kind: 'empty-loci'
}

export type TargetLabel = {
  kind: 'element-loci'
  entryName: string
  chain: string
  residue: HighlightResidue
  formalCharge: number
  atom?: HighlightAtom
}

export type BondLabel = {
  kind: 'bond-loci'
  pair: [
    {
      entryName: string
      chain: string
      residue: HighlightResidue
      formalCharge: number
      atom: HighlightAtom
    },
    {
      entryName: string
      chain: string
      residue: HighlightResidue
      formalCharge: number
      atom: HighlightAtom
    },
  ]
}

export type InteractionLabel = {
  kind: 'structure-interactions'

  pair: [TargetLabel, TargetLabel]
  info: {
    kind:
      | 'ionic'
      | 'pi-stacking'
      | 'cation-pi'
      | 'halogen-bond'
      | 'hydrogen-bond'
      | 'metal-coordination'
      | 'unknown'
      | 'covalent'
      | 'hydrophobic'
      | 'weak-hydrogen-bond'
      | (string & {})
  }
}

type HighlightResidue = {
  /**
   * @example 'ASP'
   */
  labelCompId: string
  /**
   * @example 800
   */
  authSeqId: number
}

type HighlightAtom = {
  /**
   * 732
   */
  id: number
  /**
   * @example 'C'
   */
  typeSymbol: string
  /**
   * @example 'CA'
   */
  authAtomId: string

  x: number
  y: number
  z: number
}
