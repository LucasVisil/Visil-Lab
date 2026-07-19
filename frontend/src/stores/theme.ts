import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  const stored = localStorage.getItem('visil_theme')
  const isDark = ref(stored ? stored === 'dark' : true) // dark is the default brand theme

  function apply() {
    document.documentElement.classList.toggle('dark', isDark.value)
  }

  function toggle() {
    isDark.value = !isDark.value
  }

  watch(isDark, (value) => {
    localStorage.setItem('visil_theme', value ? 'dark' : 'light')
    apply()
  })

  apply()

  return { isDark, toggle }
})
