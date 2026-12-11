<template>
  <fieldset class="mb-6 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto_auto]" disabled>
    <legend class="sr-only">Filtrovanie hier</legend>
    <label>
      <span class="sr-only">Hľadať hru</span>
      <input class="filter-field" type="search" placeholder="Hľadať hru…" />
    </label>
    <label>
      <span class="sr-only">Žáner</span>
      <select class="filter-field">
        <option>Všetky žánre</option>
      </select>
    </label>
    <label>
      <span class="sr-only">Platforma</span>
      <select class="filter-field">
        <option>Všetky platformy</option>
      </select>
    </label>
  </fieldset>
</template>
