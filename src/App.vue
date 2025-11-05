<script setup>
  import Calendar from './components/Calendar.vue'
  import { VaInput } from 'vuestic-ui'
  import { ref, computed } from 'vue'
  import { DATE_PICKER_LANGUAGE_OPTIONS } from "./helpers.js";
  import Switcher from "./components/Switcher.vue";

  const selectedDate = ref(new Date('2020-01-14'))
  const language = ref('en')

  const formatedDate = computed(() => {
    if (!selectedDate.value) return ''

    const date = selectedDate.value

    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()

    return `${year}-${month}-${day}`
  })
</script>

<template>
  <Calendar
      :date="selectedDate"
      :languageOptions="DATE_PICKER_LANGUAGE_OPTIONS[language]"
      @update:date="selectedDate = $event"
  />
  <div class="inputsWrapper">
    <VaInput
      v-model="formatedDate"
      label="Date"
      readonly
    />
    <Switcher
      :language="language"
      @update:language="language = $event"
    />
  </div>
</template>

<style scoped>
  .inputsWrapper {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
</style>
