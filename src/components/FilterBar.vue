<script setup lang="ts">
defineProps<{ enabled?: boolean, genres?: string[], platforms?: string[] }>()
const search = defineModel<string>('search')
const genre = defineModel<string>('genre')
const platform = defineModel<string>('platform')
</script>

<template>
  <fieldset class="mb-6 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]" :disabled="!enabled">
    <legend class="sr-only">Filtrovanie hier</legend>
    <label>
      <span class="sr-only">Hľadať hru</span>
      <input v-model="search" class="filter-field" type="search" placeholder="Hľadať hru…" />
    </label>
    <label>
      <span class="sr-only">Žáner</span>
      <select v-model="genre" class="filter-field">
        <option value="">Všetky žánre</option>
        <option v-for="item in genres" :key="item" :value="item">{{ item }}</option>
    </select>
    </label>
    <label>
      <span class="sr-only">Platforma</span>
      <select v-model="platform" class="filter-field">
        <option value="">Všetky platformy</option>
        <option v-for="item in platforms" :key="item" :value="item">{{ item }}</option>
      </select>
    </label>
  </fieldset>
</template>
