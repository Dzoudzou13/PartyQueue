<script setup lang="ts">
import type { Game } from '@/types/partyqueue'

defineProps<{ game: Game }>()
</script>

<template>
  <article class="game-card" :class="`cover-${game.cover}`">
    <div class="cover game-cover" aria-hidden="true">
      <img v-if="game.coverUrl" :src="game.coverUrl" loading="lazy" alt="" />
      <span v-else>{{ game.emoji }}</span>
    </div>
    <div class="game-card-body">
      <h3 class="game-card-title">{{ game.title }}</h3>
      <p class="game-card-meta"><slot name="meta" /></p>
      <div class="game-card-footer">
        <slot name="footer" />
      </div>
    </div>
  </article>
</template>
