<template>
  <VaSelect
    label="Language"
    :modelValue="language"
    @update:modelValue="$emit('update:language', $event)"
    :options="SELECT_OPTIONS"
  />
</template>

<script setup>
  import { VaSelect } from 'vuestic-ui'
  import { SELECT_OPTIONS } from '../helpers.js'

  defineProps(['language'])
  defineEmits(['@update:language'])
</script>
