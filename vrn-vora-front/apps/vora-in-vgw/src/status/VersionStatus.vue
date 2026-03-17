<script setup lang="ts">
import { onMounted } from 'vue'
import { formatISO } from 'date-fns'
import { useDialog } from '../dialog/useDialog'
import Dialog from '../dialog/Dialog.vue'

const appVersion = __APP_VERSION__ ? 'v' + __APP_VERSION__ : 'unknown'
const buildDate = __APP_BUILD_DATE__
  ? formatISO(new Date(__APP_BUILD_DATE__))
  : 'unknown'

const dialog = useDialog()

onMounted(() => {
  const confirmedVersion = localStorage.getItem('vora-version-confirmed')
  if (confirmedVersion !== appVersion && appVersion !== 'unknown') {
    dialog.reveal()
    localStorage.setItem('vora-version-confirmed', appVersion)
  }
})
</script>

<template>
  <div
    class="pl-2 pr-1.5 h-full grid place-content-center google-sans-code text-xs text-white cursor-pointer"
    :class="{ 'bg-black/40': dialog.isRevealed.value }"
    :title="`${appVersion} | Build Date: ${buildDate}`"
    @click="dialog.isRevealed.value ? dialog.close() : dialog.reveal()"
  >
    <span v-if="!dialog.isRevealed.value"> {{ appVersion }} </span>
    <span v-else> {{ buildDate }} </span>
  </div>
  <Dialog
    title="VORA Version History"
    :dialog="dialog"
    class="w-[50vw] min-w-[500px] max-w-[800px] h-[80vh] min-h-[400px] max-h-[650px] overflow-auto noto-sans-kr"
  >
    <div class="p-4 pb-6 flex flex-col gap-5">
      <section>
        <h1>v2.1.0</h1>
        <time>2026-03-17</time>
        <ul>
          <li>
            삭제 기능 추가
            <ul>
              <li>선택된 Residue, Chain, Model 단위 삭제</li>
              <li>Tree 패널에서 팝업 호출 시 삭제 메뉴 추가</li>
            </ul>
          </li>
          <li>
            키보드 입력 기능 추가
            <ul>
              <li>삭제  : Delete</li>
              <li>Undo : Ctrl + Z</li>
              <li>Redo : Ctrl + Shift + Z</li>
              <li>Save : Ctrl + S</li>
            </ul>
          </li>
          <li>
            Tree 패널 팝업 내보내기 기능 추가, 삭제된 구조는 내보내기 목록에서 제외 후 저장
            <ul>
              <li>CIF</li>
              <li>PDB</li>
              <li>MOL</li>
              <li>MOL2</li>
              <li>SDF</li>
            </ul>
          </li>
          <li><b>VORA 확장자 Save/Load 기능 추가</b></li>
        </ul>
      </section>
      <section>
        <h1>v2.0.8</h1>
        <time>2026-03-04</time>
        <ul>
          <li>
            구조 성능 개선
            <ul>
              <li>단백질 구조 UI 스크롤링</li>
              <li>잔기 및 라벨 표현</li>
            </ul>
          </li>
          <li>Missing 구간 표시 On/Off 버튼 추가</li>
          <li>List 패널에서 구조 다중 선택 삭제 지원</li>
          <li>PDB 입력 시 한글 키보드 입력 자동 보정(영문 변환)</li>
        </ul>
      </section>
      <section>
        <h1>v2.0.7</h1>
        <time>2026-02-05</time>

        <ul>
          <li>VORA 업데이트시 Version 정보 팝업 자동 호출</li>
          <li>Docking Jobs 팝업에서 타이틀 우측 Program 추가</li>
          <li>
            Docking Jobs 팝업에서 Result 탭의 Ligands를 추가 Smiles가 ChemDraw
            Canvas로 생성됨
          </li>
          <li>
            Docking Jobs 팝업에서 Result 탭의 Ligand를 개별 선택하여 <br />
            해당 Poses 리스트 체크 박스 선택 되도록 수정
          </li>
          <li>Jobs 팝업에서 Result 탭의 Poses 테이블 Smiles 필드 삭제</li>
        </ul>
      </section>
      <section>
        <h1>v2.0.6</h1>
        <time>2026-01-27</time>

        <ul>
          <li>
            계산할 리간드 추가시, 이름이 알파벳의 무작위 조합으로 생성 되도록
            수정
          </li>
          <ul>
            <li>ex) DIWX-AEUQ, ABZA-EKCO, BDEZ-KIOS</li>
            <li>이전의 docking에 사용했던 리간드는 동일한 이름으로 생성</li>
          </ul>
          <li>계산할 리간드의 이름 수정이 용이하게 수정</li>
          <li>
            Docking 결과 history에서, 사용했던 파라미터와 리간드를 불러올 수
            있게 개선
          </li>
        </ul>
      </section>

      <section>
        <h1>v2.0.5</h1>
        <time>2026-01-20</time>
        <ul>
          <li>TreeSection CIF Export 기능 최적화</li>
          <li>Docking Jobs Polling 기능 최적화</li>
          <li>Docking MakeSection Ligand Validation 기능 최적화</li>
          <li>
            Docking MakeSection Ligand ChemDraw 작성시 Canvas가 예측불가능하게
            회전하거나 변경되는 문제 수정 (RDKit sanitize 제거)
          </li>
          <li>
            현재 페이지에서 생성한 Docking Job이 완료되면 Dialog 없이 즉시
            Load하는 기능 추가
          </li>
        </ul>
      </section>

      <section>
        <h1>v2.0.4</h1>
        <time>2026-01-13</time>
        <ul>
          <li>Show Polar Hydrogens Only 실행속도 개선</li>
          <li>Docking 요청시 filename whitespace로 인한 버그 수정</li>
          <li>Docking Jobs Section에서 Error 메시지 표현</li>
          <li>
            sdf 파일이 Include 된 상태에서 Align 기능이 작동하지 않는 문제 수정
          </li>
          <li>
            Align된 Structure로부터 Docking Box가 최초 좌표 기반으로 생성되는
            문제 수정
          </li>
          <li>Align된 데이터를 활용하는 기능 총 점검</li>
          <li>
            TreeSection 각 Row에서 해당 Structure cif 파일 Export 기능 추가
          </li>
          <li>ListSection에서 Cartoon 색상 최초값 ColorBox 제거</li>
          <li>
            Structure Entry 이름 변경시 SequencePanel에 반영되지 않는 문제 수정
          </li>
          <li>보안 강화</li>
          <li>코드 개선</li>
        </ul>
      </section>

      <section>
        <h1>v2.0.3</h1>
        <time>2025-12-29</time>
        <ul>
          <li>
            이전과 같은 XYZ & WHD에 대해 Docking Box가 그려지지 않는 문제 수정
          </li>
          <li>
            Docking Job의 Name 기본값을 email 전체가 아닌 local part만
            사용하도록 변경
          </li>
          <li>
            DataTable Include 이동 버튼 버그 수정 및 키보드 화살표로 이동할 수
            있도록 기능 추가
          </li>
          <li>
            Transparency Rendering 옵션 API 추가 'blended' | 'wboit' | 'dpoit'
          </li>
          <li>
            Interaction을 켠 상태에서 Include 변경시 에러가 발생하는 문제 수정
            (PromiseQueue 적용)
          </li>
          <li>보안 강화</li>
        </ul>
      </section>

      <section>
        <h1>v2.0.2</h1>
        <time>2025-12-11</time>
        <ul>
          <li>DataTable 테이블 헤더에 Score별 설명 Tooltip 추가</li>
          <li>
            ChemDraw에 붙여넣었을때 SMILES가 계속 변경되는 문제 수정 (RDKit
            sanitize 적용)
          </li>
        </ul>
      </section>

      <section>
        <h1>v2.0.1</h1>
        <time>2025-12-10</time>
        <ul>
          <li>Docking 결과에 Pose Score 추가</li>
          <li>Docking Make Section Ligand ListView에 pKa Adjust 버튼 추가</li>
          <li>Sequence Panel Scrollbar UI 변경</li>
        </ul>
      </section>

      <section>
        <h1>v2.0.0</h1>
        <time>2025-12-08</time>
        <ul>
          <li>VORA v2</li>
        </ul>
      </section>
    </div>
  </Dialog>
</template>

<style scoped>
dialog {
  section {
    display: flex;
    flex-direction: column;
    gap: 4px;

    h1 {
      font-weight: bold;
      font-size: 24px;
      line-height: 24px;
    }

    time {
      font-weight: 300;
      font-size: 14px;
    }

    ul {
      list-style-type: disc;
      list-style-position: outside;
      padding-left: 20px;
    }
  }
}
</style>
