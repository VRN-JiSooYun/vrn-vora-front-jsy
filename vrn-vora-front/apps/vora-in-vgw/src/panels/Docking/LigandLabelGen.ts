/**
 * 1. FNV-1a Hash (문자열 -> 숫자 변환)
 */
function fnv1a(str: string): number {
  let hash = 0x811c9dc5
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return hash >>> 0
}

/**
 * 2. Mulberry32 (시드 기반 난수 생성기)
 */
function mulberry32(seed: number): () => number {
  let currentSeed = seed
  return function () {
    let t = (currentSeed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * 3. 메인 함수: SMILES -> "XXXX-XXXX" (알파벳 코드)
 * 변경된 부분
 */
function smilesToCode(smiles: string): string {
  // 1. 사용할 문자셋 정의 (숫자를 포함하고 싶다면 "0123456789"를 추가하세요)
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

  // 2. 해시 및 RNG 초기화
  const seed = fnv1a(smiles)
  const rng = mulberry32(seed)

  return Array.from({ length: 8 })
    .reduce<string[]>((acc) => {
      const randomIndex = Math.floor(rng() * CHARS.length)
      return [...acc, CHARS[randomIndex]!]
    }, [])
    .toSpliced(4, 0, '-')
    .join('')
}

export { smilesToCode }
