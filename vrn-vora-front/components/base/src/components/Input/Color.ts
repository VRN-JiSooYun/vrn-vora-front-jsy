// hex (#rrggbb 또는 #rgb) -> HSV 변환 (h:0-360, s:0-100, v:0-100)
function hexToHsv(hex: string): { h: number; s: number; v: number } | null {
  if (!hex) return null
  const cleaned = hex.trim().toLowerCase()
  const raw = cleaned.startsWith('#') ? cleaned.slice(1) : cleaned
  if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/.test(raw)) return null
  let r: number, g: number, b: number
  if (raw.length === 3) {
    const rHex = raw.charAt(0)
    const gHex = raw.charAt(1)
    const bHex = raw.charAt(2)
    r = parseInt(rHex + rHex, 16)
    g = parseInt(gHex + gHex, 16)
    b = parseInt(bHex + bHex, 16)
  } else {
    r = parseInt(raw.substring(0, 2), 16)
    g = parseInt(raw.substring(2, 4), 16)
    b = parseInt(raw.substring(4, 6), 16)
  }
  const rf = r / 255
  const gf = g / 255
  const bf = b / 255
  const max = Math.max(rf, gf, bf)
  const min = Math.min(rf, gf, bf)
  const delta = max - min
  let h = 0
  if (delta !== 0) {
    if (max === rf) {
      h = ((gf - bf) / delta) % 6
    } else if (max === gf) {
      h = (bf - rf) / delta + 2
    } else {
      h = (rf - gf) / delta + 4
    }
    h *= 60
    if (h < 0) h += 360
  }
  const v = max
  const s = max === 0 ? 0 : delta / max
  return { h, s: s * 100, v: v * 100 }
}

function hsvToHex(h: number, s: number, v: number) {
  s /= 100
  v /= 100
  const c = v * s
  const hh = h / 60
  const x = c * (1 - Math.abs((hh % 2) - 1))
  let r = 0,
    g = 0,
    b = 0
  if (hh >= 0 && hh < 1) {
    r = c
    g = x
    b = 0
  } else if (hh < 2) {
    r = x
    g = c
    b = 0
  } else if (hh < 3) {
    r = 0
    g = c
    b = x
  } else if (hh < 4) {
    r = 0
    g = x
    b = c
  } else if (hh < 5) {
    r = x
    g = 0
    b = c
  } else {
    r = c
    g = 0
    b = x
  }
  const m = v - c
  r = Math.round((r + m) * 255)
  g = Math.round((g + m) * 255)
  b = Math.round((b + m) * 255)
  const toHex = (n: number) => n.toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

export { hexToHsv, hsvToHex }
