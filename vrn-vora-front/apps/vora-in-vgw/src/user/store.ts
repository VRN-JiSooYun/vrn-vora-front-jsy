import { defineStore } from 'pinia'
import { ref } from 'vue'

// var _TRK_USERID = "{{request.user.username}}";
// var _TRK_USERNM = "{{request.user.member.member_name}}";

export const useUser = defineStore('user', () => {
  /**
   * Usually, this is the gmail address used to log in.
   *
   * Comes from `username` column in `auth_user` table
   *
   * @example "someone" from "someone@example.com"
   */
  const id = ref<string>()
  /**
   * Usually, this is the real name of the user in Korean.
   *
   * Comes from `member_name` column in `member_member` table (referencing (auth_user) table)
   *
   * @example "홍길동"
   */
  const fullname = ref<string>()

  let isInitialized = setInterval(() => {
    console.log('Checking user info...')
    if ((window as any)._TRK_USERID) {
      id.value = (window as any)._TRK_USERID
      fullname.value = (window as any)._TRK_USERNM || 'member_name_not_found'
      clearInterval(isInitialized)
    }
  }, 1000)
  return { id, fullname }
})
