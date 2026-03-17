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
import type { StateBuilder } from 'molstar/lib/mol-state'
import type { StructureRepresentationBuiltInProps } from 'molstar/lib/mol-plugin-state/helpers/structure-representation-params'
import { Color } from 'molstar/lib/mol-util/color'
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

class VoraLigandResidue extends VoraResidue {
  static async create(...params: VoraResidueCtorParams) {
    return await new VoraLigandResidue(...params).initialized
  }
  private constructor(...params: VoraResidueCtorParams) {
    super(...params)
  }

  get tag(): string {
    return 'ligand'
  }
  get defaultReprProps() {
    return ReprProps.StickMedium
  }

  override buildLabelRepr(
    builder: StateBuilder.Root,
    level: 'element' | 'residue',
  ): void {
    let reprProps: StructureRepresentationBuiltInProps
    switch (level) {
      case 'element':
        reprProps = LigandElementLabelProps
        break
      case 'residue':
        reprProps = LigandResidueLabelProps
        break
    }

    reprProps = structuredClone(reprProps)
    reprProps.colorParams = {
      value: this.model.entry.color,
    }

    return this.buildRepr(builder, reprProps)
  }
}

class VoraLigandChain extends VoraChain<VoraLigandResidue> {
  static async create(...params: VoraChainCtorParams<VoraLigandResidue>) {
    return await new VoraLigandChain(...params).initialized
  }

  protected createResidue(...params: VoraResidueCtorParams) {
    return VoraLigandResidue.create(...params)
  }
}

class VoraLigandEntity extends VoraEntity<VoraLigandChain, VoraLigandResidue> {
  static async create(...params: VoraEntityCtorParams) {
    return await new VoraLigandEntity(...params).initialized
  }

  get type() {
    return 'ligand'
  }

  protected get defaultEntityReprProps(): StructureRepresentationBuiltInProps {
    return LigandEntityDefaultProps
  }

  get query() {
    return StructureSelectionQueries.ligand
  }

  protected createChain(...params: VoraChainCtorParams<VoraLigandResidue>) {
    return VoraLigandChain.create(...params)
  }

  #toResidueReprKey(residue: VoraLigandResidue): AtomReprResidueKey {
    return {
      entityRef: residue.chain.entity.component.ref,
      structureRef: residue.model.structure.ref,
      chainId: residue.residue.chain,
      authSeqId: residue.residue.authSeqId,
    }
  }

  async #applyAtomReprKind(
    kind: AtomReprKind,
    residues: readonly VoraLigandResidue[],
  ) {
    if (residues.length === 0) return

    const keys = residues.map((residue) => this.#toResidueReprKey(residue))
    const structureManager = this.vm.managers.structure
    const changed = structureManager.setAtomReprKind(keys, kind)
    if (!changed) return

    await structureManager.reapplyAtomRepresentations()
  }

  override buildDefaultRepr(
    _builder: StateBuilder.Root,
    opts?: BuildDefaultReprOptions,
  ) {
    const sourceTargetResidues =
      opts?.ligand?.targetResidues ??
      this.vm.managers.structure.getTargetResidues({
        scope: 'all',
        entityTypes: ['ligand'],
      })

    const targetResidues = sourceTargetResidues.filter(
      (residue): residue is VoraLigandResidue => residue.chain.entity === this,
    )

    const residueCount = targetResidues.length
    const shouldSimplifyByThreshold =
      opts?.ligand?.residueThreshold != null &&
      residueCount > opts.ligand.residueThreshold

    const kind: AtomReprKind =
      opts?.ligand?.simplified || shouldSimplifyByThreshold
        ? 'spacefill'
        : 'ball-and-stick'

    void this.#applyAtomReprKind(kind, targetResidues)
    return undefined
  }
}

const LigandResidueLabelProps: StructureRepresentationBuiltInProps = {
  type: 'label',
  typeParams: {
    level: 'residue',
    borderWidth: 0.2,
    borderColor: Color.fromHexStyle('#000000'),
  },
  color: 'uniform',
  colorParams: {
    // fill with entry color
    // value: Color.fromHexStyle('#00ff00'),
  },
}
const LigandElementLabelProps: StructureRepresentationBuiltInProps = {
  type: 'label',
  typeParams: {
    level: 'element',
    borderWidth: 0.2,
    borderColor: Color.fromHexStyle('#000000'),
  },
  color: 'uniform',
  colorParams: {
    // fill with entry color
    // value: Color.fromHexStyle('#00ff00'),
  },
}

const LigandEntityDefaultProps: StructureRepresentationBuiltInProps = {
  type: 'ball-and-stick',
  color: 'element-symbol',
} as const

export { VoraLigandResidue, VoraLigandChain, VoraLigandEntity }
