import { ParamDefinition as PD } from 'molstar/lib/mol-util/param-definition'
import { Color } from 'molstar/lib/mol-util/color'
import {
  IonicProvider,
  PiStackingProvider,
  CationPiProvider,
} from 'molstar/lib/mol-model-props/computed/interactions/charged'
import { HalogenBondsProvider } from 'molstar/lib/mol-model-props/computed/interactions/halogen-bonds'
import {
  HydrogenBondsProvider,
  WeakHydrogenBondsProvider,
} from 'molstar/lib/mol-model-props/computed/interactions/hydrogen-bonds'
import { HydrophobicProvider } from 'molstar/lib/mol-model-props/computed/interactions/hydrophobic'
import { MetalCoordinationProvider } from 'molstar/lib/mol-model-props/computed/interactions/metal'

/**
 *  Methods are heavily copied from molstar's Interaction extension & example.
 *
 * - `src/examples/interactions/index.tsx`
 * - `src/extensions/interactions/transforms.ts`
 */
const DefaultValues = {
  ionic: PD.getDefaultValues(IonicProvider.params),
  piStacking: PD.getDefaultValues(PiStackingProvider.params),
  cationPi: PD.getDefaultValues(CationPiProvider.params),
  halogenBonds: PD.getDefaultValues(HalogenBondsProvider.params),
  hydrogenBonds: PD.getDefaultValues(HydrogenBondsProvider.params),
  weakHydrogenBonds: PD.getDefaultValues(WeakHydrogenBondsProvider.params),
  hydrophobic: PD.getDefaultValues(HydrophobicProvider.params),
  metalCoordination: PD.getDefaultValues(MetalCoordinationProvider.params),
} as const

const VoraInteractionProviders = {
  // Ionic Interaction (이온 결합)
  // [v] Salt Bridge => Ionic에 Salt Bridge 가 포함된 개념임
  //
  // 정의: 양전하와 음전하를 띤 이온 사이의 정전기적 인력.
  // 특징: 강도가 비교적 크며, 용매(특히 물)의 극성에 따라 안정성이 달라짐.
  // 예시: 단백질의 아미노산 잔기(예: Lys⁺와 Asp⁻) 사이의 salt bridge.
  ionic: { name: 'on', params: DefaultValues.ionic },
  // π–π Stacking (방향족 고리 적층 상호작용)
  // [v] Pi-pi stacking
  //
  // 정의: 방향족 고리의 π 전자 구름 사이에서 발생하는 인력.
  // 특징: 평행 적층(parallel stacking) 또는 오프셋 적층(offset stacking) 형태로 나타남.
  // 예시: DNA 염기쌍의 stacking, 유기 반도체의 전도성 향상.
  piStacking: { name: 'on', params: DefaultValues.piStacking },
  // Cation–π Interaction (양이온–π 상호작용)
  // [v] Pi-cation
  //
  // 정의: 양이온(예: Na⁺, Lys⁺)과 방향족 고리의 π 전자 구름 사이의 인력.
  // 특징: 단백질-리간드 결합에서 흔히 관찰되며, 선택적 분자 인식에 중요.
  // 예시: 아세틸콜린 수용체에서 양이온과 방향족 고리 사이의 결합.
  cationPi: { name: 'on', params: DefaultValues.cationPi },
  // Halogen Bond (할로젠 결합)
  //
  // 정의: 할로젠 원자(X = Cl, Br, I 등)가 전자밀도 부족 영역(σ-hole)을 통해 전자 주개(donor)와 상호작용하는 결합.
  // 특징: 수소 결합과 유사한 방향성과 선택성을 가지며, crystal engineering에서 자주 활용.
  // 예시: 약물-단백질 결합에서 할로젠 치환기가 결합 친화성을 높임.
  halogenBonds: { name: 'on', params: DefaultValues.halogenBonds },
  // Hydrogen Bond (수소 결합)
  // [v] H-bonds
  //
  // 정의: 부분적으로 양전하를 띤 H와 전기음성 원자(O, N, F 등) 사이의 인력.
  // 특징: 방향성이 뚜렷하고 생체분자 구조 안정화에 핵심적.
  // 예시: DNA 염기쌍(A–T, G–C)의 결합, 단백질 α-helix와 β-sheet 형성.
  hydrogenBonds: { name: 'on', params: DefaultValues.hydrogenBonds },
  // Metal Coordination (금속 배위 결합)
  // any-color
  //
  // 정의: 금속 이온과 전자쌍을 가진 리간드 사이의 상호작용.
  // 특징: 공유 결합과 비공유 결합의 중간 성격을 가지며, 강도와 방향성이 다양.
  // 예시: 헴(heme)에서 Fe²⁺와 피롤 고리의 배위, 효소 활성 부위의 금속 이온 결합.
  metalCoordination: {
    name: 'on',
    params: DefaultValues.metalCoordination,
  },
  // Weak Hydrogen Bonds
  //
  // 정의: 전형적인 강한 수소결합보다 약한 형태(C–H···O, S–H···O 등).
  // 특징: 결합 에너지가 낮고 방향성이 약해 쉽게 형성·해체됨.
  // 예시: 단백질-리간드 결합에서 보조적 상호작용.
  // weakHydrogenBonds: { name: 'on', params: DefaultValues.weakHydrogenBonds },
  // Hydrophobic Interaction
  //
  // 정의: 비극성 분자가 물 속에서 서로 뭉쳐 물과의 접촉을 최소화하는 현상.
  // 특징: 물의 수소결합 네트워크를 유지하려는 성질로 인해 엔트로피 주도적 발생.
  // 예시: 단백질 접힘 과정과 세포막 이중층 형성.
  // hydrophobic: { name: 'on', params: DefaultValues.hydrophobic },
} as const

const VoraInteractionsShapeCylinderRadius = 0.2
const VoraInteractionsShapeParams = {
  kinds: [
    'ionic',
    'pi-stacking',
    'cation-pi',
    'halogen-bond',
    'hydrogen-bond',
    'metal-coordination',
  ] as (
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
  )[],
  styles: {
    ionic: {
      style: 'dashed',
      color: Color.fromHexStyle('#ff2eff'),
      radius: VoraInteractionsShapeCylinderRadius,
    },
    'pi-stacking': {
      style: 'dashed',
      color: Color.fromHexStyle('#06c5ff'),
      radius: VoraInteractionsShapeCylinderRadius,
    },
    'cation-pi': {
      style: 'dashed',
      color: Color.fromHexStyle('#468c00'),
      radius: VoraInteractionsShapeCylinderRadius,
    },
    'halogen-bond': {
      style: 'dashed',
      color: Color.fromHexStyle('#aa00ff'),
      radius: VoraInteractionsShapeCylinderRadius,
    },
    // HydrogenVisual has arrowOffset & showArrow fields
    'hydrogen-bond': {
      style: 'dashed', // origin: 'solid'
      color: Color.fromHexStyle('#ffff00'),
      radius: VoraInteractionsShapeCylinderRadius,
      arrowOffset: 0.18, // default: 0.18
      showArrow: false, // default: true
    },
    'metal-coordination': {
      style: 'dashed',
      color: Color.fromHexStyle('#708090'),
      radius: VoraInteractionsShapeCylinderRadius,
    },
  },
}

export { VoraInteractionProviders, VoraInteractionsShapeParams }
