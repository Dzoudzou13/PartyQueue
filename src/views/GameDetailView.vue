<script setup lang="ts">
import MatchBadge from '../components/MatchBadge.vue'
import PlayerChip from '../components/PlayerChip.vue'
import SectionHeading from '../components/SectionHeading.vue'

import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePartyStore } from '../stores/party'

const route = useRoute()
const store = usePartyStore()

const game = computed(() => {
  return store.games.find((item) => item.id === route.params.id)
})

const match = computed(() =>
  store.gameMatches.find((item) => item.game.id === game.value?.id),
)

const isOwned = computed(() => {
  const gameId = game.value?.id
  if (!gameId) return false

  return store.currentPlayer?.ownedGameIds.includes(gameId) ?? false
})

const isWishlisted = computed(() => {
  const gameId = game.value?.id
  return gameId ? store.wishlistGameIds.includes(gameId) : false
})
</script>

<template>
  <div>
    <RouterLink class="text-link mb-5 inline-block" to="/hry">← Späť na katalóg</RouterLink>
    <template v-if="game">
      <section class="panel cover-blue grid gap-5 sm:grid-cols-[minmax(10rem,15rem)_1fr] sm:gap-8">
        <img v-if="game?.coverUrl" :src="game.coverUrl" alt="" class="w-full rounded-xl" />
        <span v-else>{{ game?.emoji }}</span>
        <div>
          <SectionHeading class="mb-4">
            {{ game?.title || 'Hra sa nenašla' }}
            <template #description>{{ game?.description || 'Popis hry nie je k dispozícii.' }}</template>
          </SectionHeading>

          <dl class="mb-5 flex flex-wrap gap-x-7 gap-y-3">
            <div>
              <dt class="text-xs text-muted">Žáner</dt>
              <dd class="text-sm font-bold">{{ game?.genre || 'Žáner nie je k dispozícii.' }}</dd>
            </div>
            <div>
              <dt class="text-xs text-muted">Platforma partie</dt>
              <dd class="text-sm font-bold">{{ game?.platforms?.join(', ') || 'Platforma nie je k dispozícii.' }}</dd>
            </div>
            <div>
              <dt class="text-xs text-muted">Počet hráčov</dt>
              <dd class="text-sm font-bold">{{ game?.minPlayers }} – {{ game?.maxPlayers }}</dd>
            </div>
            <div>
              <dt class="text-xs text-muted">Cena</dt>
              <dd class="text-sm font-bold">{{ game?.isFree ? 'Zadarmo' : 'Platená' }}</dd>
            </div>
          </dl>
          <button type="button" class="button-secondary" @click="store.toggleOwned(game.id)">
            {{ isOwned ? 'Odobrať z knižnice' : 'Pridať do knižnice' }}
          </button>
          <button type="button" class="button-secondary" @click="store.toggleWishlist(game.id)">
            {{ isWishlisted ? 'Odobrať z wishlistu' : 'Pridať do wishlistu' }}
          </button>
        </div>
      </section>

      <section class="panel mt-4">
        <header class="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-bold">Kto má túto hru?</h2>
          <MatchBadge v-if="match">
            {{ match.ownedCount }} zo {{ match.playerCount }}
          </MatchBadge>
        </header>

        <div class="grid gap-3 min-[400px]:grid-cols-2 lg:grid-cols-4">
          <PlayerChip v-for="player in store.activePlayers" :key="player.id" class="rounded-xl bg-raised p-2.5">
            <template #avatar>{{ player.emoji }}</template>
            {{ player.name }}
            <template #detail>{{ player.ownedGameIds.includes(game.id) ? 'Má hru' : 'Nemá hru' }}</template>
          </PlayerChip>
        </div>
      </section>
    </template>
    <p v-else>Hra sa nenašla.</p>
  </div>
</template>
