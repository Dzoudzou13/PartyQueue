<script setup lang="ts">
import { VChip } from 'vuetify/components/VChip'
</script>

<template>
  <VChip color="#c4f471" variant="tonal" size="small" class="font-semibold">
    <span class="mr-1" aria-hidden="true">✦</span>
    <slot />
  </VChip>
</template>
