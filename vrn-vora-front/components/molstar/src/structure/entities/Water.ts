import { StructureSelectionQueries } from 'molstar/lib/mol-plugin-state/helpers/structure-selection-query'
import { VoraChain, type VoraChainCtorParams } from './VoraChain'
import {
  VoraEntity,
  type BuildDefaultReprOptions,
  type VoraEntityCtorParams,
} from './VoraEntity'
import {
  ReprProps,
  VoraResidue,
  type VoraResidueCtorParams,
} from './VoraResidue'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import type { AtomReprResidueKey, VoraLigandResidue } from '../..'
import type { StateBuilder } from 'molstar/lib/mol-state/state/builder'

type AtomReprKind =
  | 'line'
  | 'stick-very-thin'
  | 'stick-thin'
  | 'stick-medium'
  | 'stick-thick'
  | 'stick-very-thick'
  | 'ball-and-stick'
  | 'spacefill'

class VoraWaterResidue extends VoraResidue {
  static async create(...params: VoraResidueCtorParams) {
    return await new VoraWaterResidue(...params).initialized
  }
  private constructor(...params: VoraResidueCtorParams) {
    super(...params)
  }

  get tag(): string {
    return 'water'
  }
  get defaultReprProps() {
    return ReprProps.BallAndStick
  }
}
class VoraWaterChain extends VoraChain<VoraWaterResidue> {
  static async create(...params: VoraChainCtorParams<VoraWaterResidue>) {
    return await new VoraWaterChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraWaterResidue.create(...params)
  }
}

class VoraWaterEntity extends VoraEntity<VoraWaterChain, VoraWaterResidue> {
  static async create(...params: VoraEntityCtorParams) {
    return await new VoraWaterEntity(...params).initialized
  }

  get type() {
    return 'water'
  }

  protected get defaultEntityReprProps(): StructureRepresentationBuiltInProps {
    return WaterEntityDefaultProps
  }

  get query() {
    return StructureSelectionQueries.water
  }

  protected createChain(...params: VoraChainCtorParams<VoraWaterResidue>) {
    return VoraWaterChain.create(...params)
  }

  #toResidueReprKey(residue: VoraWaterResidue): AtomReprResidueKey {
    return {
      entityRef: residue.chain.entity.component.ref,
      structureRef: residue.model.structure.ref,
      chainId: residue.residue.chain,
      authSeqId: residue.residue.authSeqId,
    }
  }

  #applyAtomReprKind(
    kind: AtomReprKind,
    residues: readonly VoraWaterResidue[],
  ) {
    if (residues.length === 0) return false

    const keys = residues.map((residue) => this.#toResidueReprKey(residue))
    const structureManager = this.vm.managers.structure
    return structureManager.setAtomReprKind(keys, kind)
  }

  override buildDefaultRepr(
    _builder: StateBuilder.Root,
    opts?: BuildDefaultReprOptions,
  ) {
    const sourceTargetResidues =
      opts?.water?.targetResidues ??
      this.vm.managers.structure.getTargetResidues({
        scope: 'all',
        entityTypes: ['water'],
      })

    const targetResidues = sourceTargetResidues.filter(
      (residue): residue is VoraWaterResidue => residue.chain.entity === this,
    )

    const residueCount = targetResidues.length
    const shouldSimplifyByThreshold =
      opts?.ligand?.residueThreshold != null &&
      residueCount > opts.ligand.residueThreshold

    const kind: AtomReprKind = 'ball-and-stick'

    this.#applyAtomReprKind(kind, targetResidues)
    return undefined
  }
}

const WaterEntityDefaultProps: StructureRepresentationBuiltInProps = {
  type: 'ball-and-stick',
  color: 'element-symbol',
} as const

export { VoraWaterResidue, VoraWaterChain, VoraWaterEntity }
