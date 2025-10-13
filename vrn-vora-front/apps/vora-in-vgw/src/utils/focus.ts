import type { ObjectDirective } from 'vue'

export const vFocus: ObjectDirective<HTMLElement> = {
  mounted: (el) => el.focus(),
}
