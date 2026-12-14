<script setup lang="ts">
import { usePartyStore } from "./stores/party";

const store = usePartyStore();
</script>

<template>
  <div class="min-h-dvh">
    <header class="site-header">
      <div class="page-width site-bar">
        <RouterLink class="brand" to="/">
          <span class="brand-mark" aria-hidden="true">✦</span>
          <span>Party<span class="text-lime">Queue</span></span>
        </RouterLink>

        <nav class="site-nav" aria-label="Hlavná navigácia">
          <RouterLink class="nav-link" to="/">Lobby</RouterLink>
          <RouterLink class="nav-link" to="/hry">Hry</RouterLink>
          <RouterLink class="nav-link" to="/moja-kniznica">Moja knižnica</RouterLink>
          <RouterLink class="nav-link" to="/partia">Partia</RouterLink>
        </nav>

        <span class="site-profile">
          <span class="site-profile-mark" aria-hidden="true">{{ store.currentPlayer?.name?.charAt(0) }}</span>
          <span class="truncate">{{ store.currentPlayer?.name }}</span>
        </span>
      </div>
    </header>

    <main id="obsah" class="page-width page-main" tabindex="-1">
      <RouterView />
    </main>
  </div>
</template>
