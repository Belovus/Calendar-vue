<template>
  <VaDatePicker
    :modelValue="date"
    @update:modelValue="$emit('update:date', $event)"
    :weekdayNames="languageOptions.weekdayNames"
    :monthNames="languageOptions.monthNames"
  />
</template>

<script setup>
  import { VaDatePicker } from 'vuestic-ui'

  defineProps(['date', 'languageOptions'])
  defineEmits(['@update:date'])
</script>

<style scoped>
</style>
