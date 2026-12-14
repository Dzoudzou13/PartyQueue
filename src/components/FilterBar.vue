<script setup lang="ts">
defineProps<{ enabled?: boolean, genres?: string[], platforms?: string[] }>()
const search = defineModel<string>('search')
const genre = defineModel<string>('genre')
const platform = defineModel<string>('platform')
</script>

<template>
  <fieldset class="filter-bar" :disabled="!enabled">
    <legend class="sr-only">Filtrovanie hier</legend>
    <label class="filter-label filter-search">
      <span class="field-label">Hľadať hru</span>
      <span class="search-control">
        <input v-model="search" class="filter-field" type="search" placeholder="Názov hry…" />
      </span>
    </label>
    <label class="filter-label">
      <span class="field-label">Žáner</span>
      <span class="select-control">
        <select v-model="genre" class="filter-field">
          <option value="">Všetky žánre</option>
          <option v-for="item in genres" :key="item" :value="item">{{ item }}</option>
        </select>
      </span>
    </label>
    <label class="filter-label">
      <span class="field-label">Platforma</span>
      <span class="select-control">
        <select v-model="platform" class="filter-field">
          <option value="">Všetky platformy</option>
          <option v-for="item in platforms" :key="item" :value="item">{{ item }}</option>
        </select>
      </span>
    </label>
  </fieldset>
</template>
