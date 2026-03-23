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
import type { StateBuilder } from 'molstar/lib/mol-state/state/builder'
import type { AtomReprResidueKey } from '../VoraStructureManager'

type AtomReprKind =
  | 'line'
  | 'stick-very-thin'
  | 'stick-thin'
  | 'stick-medium'
  | 'stick-thick'
  | 'stick-very-thick'
  | 'ball-and-stick'
  | 'spacefill'

class VoraLipidResidue extends VoraResidue {
  static async create(...params: VoraResidueCtorParams) {
    return await new VoraLipidResidue(...params).initialized
  }
  private constructor(...params: VoraResidueCtorParams) {
    super(...params)
  }

  get tag(): string {
    return 'lipid'
  }
  get defaultReprProps() {
    return ReprProps.BallAndStick
  }
}

class VoraLipidChain extends VoraChain<VoraLipidResidue> {
  static async create(...params: VoraChainCtorParams<VoraLipidResidue>) {
    return await new VoraLipidChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraLipidResidue.create(...params)
  }
}

class VoraLipidEntity extends VoraEntity<VoraLipidChain, VoraLipidResidue> {
  static async create(...params: VoraEntityCtorParams) {
    return await new VoraLipidEntity(...params).initialized
  }

  get type() {
    return 'lipid'
  }

  protected get defaultEntityReprProps(): StructureRepresentationBuiltInProps {
    return LipidEntityDefaultProps
  }

  get query() {
    return StructureSelectionQueries.lipid
  }

  protected createChain(...params: VoraChainCtorParams<VoraLipidResidue>) {
    return VoraLipidChain.create(...params)
  }

  #toResidueReprKey(residue: VoraLipidResidue): AtomReprResidueKey {
    return {
      entityRef: residue.chain.entity.component.ref,
      structureRef: residue.model.structure.ref,
      chainId: residue.residue.chain,
      authSeqId: residue.residue.authSeqId,
    }
  }

  // 키 생성 + 구조 매니저에 atom repr kind 설정만 수행함
  #applyAtomReprKind(
    kind: AtomReprKind,
    residues: readonly VoraLipidResidue[],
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
      opts?.lipid?.targetResidues ??
      this.vm.managers.structure.getTargetResidues({
        scope: 'all',
        entityTypes: ['lipid'],
      })

    const targetResidues = sourceTargetResidues.filter(
      (residue): residue is VoraLipidResidue => residue.chain.entity === this,
    )

    const residueCount = targetResidues.length
    const shouldSimplifyByThreshold =
      opts?.lipid?.residueThreshold != null &&
      residueCount > opts?.lipid?.residueThreshold

    const kind: AtomReprKind = 'ball-and-stick'

    this.#applyAtomReprKind(kind, targetResidues)
    return undefined
  }
}

const LipidEntityDefaultProps: StructureRepresentationBuiltInProps = {
  type: 'ball-and-stick',
  color: 'element-symbol',
} as const

export { VoraLipidResidue, VoraLipidChain, VoraLipidEntity }
