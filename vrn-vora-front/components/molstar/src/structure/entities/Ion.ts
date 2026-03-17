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

class VoraIonResidue extends VoraResidue {
  static async create(...params: VoraResidueCtorParams) {
    return await new VoraIonResidue(...params).initialized
  }
  private constructor(...params: VoraResidueCtorParams) {
    super(...params)
  }

  get tag(): string {
    return 'ion'
  }
  get defaultReprProps() {
    return ReprProps.CPK
  }
}
class VoraIonChain extends VoraChain<VoraIonResidue> {
  static async create(...params: VoraChainCtorParams<VoraIonResidue>) {
    return await new VoraIonChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraIonResidue.create(...params)
  }
}

class VoraIonEntity extends VoraEntity<VoraIonChain, VoraIonResidue> {
  static async create(...params: VoraEntityCtorParams) {
    return await new VoraIonEntity(...params).initialized
  }

  get type() {
    return 'ion'
  }

  protected get defaultEntityReprProps(): StructureRepresentationBuiltInProps {
    return IonEntityDefaultProps
  }

  get query() {
    return StructureSelectionQueries.ion
  }

  protected createChain(...params: VoraChainCtorParams<VoraIonResidue>) {
    return VoraIonChain.create(...params)
  }

  #toResidueReprKey(residue: VoraIonResidue): AtomReprResidueKey {
    return {
      entityRef: residue.chain.entity.component.ref,
      structureRef: residue.model.structure.ref,
      chainId: residue.residue.chain,
      authSeqId: residue.residue.authSeqId,
    }
  }

  // 키 생성 + 구조 매니저에 atom repr kind 설정만 수행함
  #applyAtomReprKind(kind: AtomReprKind, residues: readonly VoraIonResidue[]) {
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
      opts?.ion?.targetResidues ??
      this.vm.managers.structure.getTargetResidues({
        scope: 'all',
        entityTypes: ['ion'],
      })

    const targetResidues = sourceTargetResidues.filter(
      (residue): residue is VoraIonResidue => residue.chain.entity === this,
    )

    const residueCount = targetResidues.length
    const shouldSimplifyByThreshold =
      opts?.ion?.residueThreshold != null &&
      residueCount > opts?.ion?.residueThreshold

    const kind: AtomReprKind = 'spacefill'

    this.#applyAtomReprKind(kind, targetResidues)
    return undefined
  }
}

const IonEntityDefaultProps: StructureRepresentationBuiltInProps = {
  type: 'ball-and-stick',
  color: 'element-symbol',
} as const

export { VoraIonResidue, VoraIonChain, VoraIonEntity }
