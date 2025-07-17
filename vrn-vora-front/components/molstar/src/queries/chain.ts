import { MolScriptBuilder as MS } from 'molstar/lib/mol-script/language/builder'

export function ChainTestExpression(chain: string) {
  return MS.core.rel.eq([
    MS.struct.atomProperty.macromolecular.auth_asym_id(),
    chain,
  ])
}
