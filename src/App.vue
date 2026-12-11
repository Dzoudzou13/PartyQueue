<script setup lang="ts">
import { usePartyStore } from "./stores/party";

const store = usePartyStore();
</script>

<template>
  <div class="min-h-dvh">
    <header class="border-b border-line bg-ink">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-4 sm:px-8">
        <RouterLink class="flex items-center gap-2.5 text-lg font-bold tracking-tight" to="/">
          <span class="grid size-8 place-items-center rounded-lg bg-lime text-ink" aria-hidden="true">✦</span>
          <span>Party<span class="text-lime">Queue</span></span>
        </RouterLink>

        <nav class="order-last flex w-full flex-wrap gap-1 sm:order-none sm:w-auto" aria-label="Hlavná navigácia">
          <RouterLink class="nav-link" to="/">Lobby</RouterLink>
          <RouterLink class="nav-link" to="/hry">Hry</RouterLink>
          <RouterLink class="nav-link" to="/moja-kniznica">Moja knižnica</RouterLink>
          <RouterLink class="nav-link" to="/partia">Partia</RouterLink>
        </nav>

        <span class="flex items-center gap-2 text-sm text-muted">
          <span class="grid size-8 place-items-center rounded-full bg-orchid/20 font-bold text-orchid" aria-hidden="true">{{ store.currentPlayer?.name?.charAt(0) }}</span>
          {{ store.currentPlayer?.name }}
        </span>
      </div>
    </header>

    <main id="obsah" class="mx-auto min-w-0 max-w-6xl px-4 pt-9 pb-16 sm:px-8 sm:pt-12" tabindex="-1">
      <RouterView />
    </main>
  </div>
</template>
