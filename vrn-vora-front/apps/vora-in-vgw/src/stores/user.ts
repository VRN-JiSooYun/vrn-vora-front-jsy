import { defineStore } from 'pinia'
import { ref } from 'vue'

// var _TRK_USERID = "{{request.user.username}}";
// var _TRK_USERNM = "{{request.user.member.member_name}}";

export const useUser = defineStore('user', () => {
  /**
   * Usually, this is the gmail address used to log in.
   *
   * @example "someone" from "someone@example.com"
   */
  const id = ref<string>()
  /**
   * Usually, this is the real name of the user in Korean.
   *
   * @example "홍길동"
   */
  const fullname = ref<string>()

  let isInitialized = setInterval(() => {
    console.log('Checking user info...')
    if ((window as any)._TRK_USERID && (window as any)._TRK_USERNM) {
      id.value = (window as any)._TRK_USERID
      fullname.value = (window as any)._TRK_USERNM
      clearInterval(isInitialized)
    }
  }, 1000)
  return { id, fullname }
})
