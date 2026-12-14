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
      <section class="panel detail-panel" :class="`cover-${game.cover}`">
        <div class="cover detail-cover" aria-hidden="true">
          <img v-if="game.coverUrl" :src="game.coverUrl" alt="" />
          <span v-else>{{ game.emoji }}</span>
        </div>
        <div class="min-w-0">
          <SectionHeading class="detail-heading">
            {{ game.title }}
            <template #description>{{ game.description }}</template>
          </SectionHeading>

          <dl class="detail-facts">
            <div>
              <dt>Žáner</dt>
              <dd>{{ game.genre }}</dd>
            </div>
            <div>
              <dt>Platformy</dt>
              <dd>{{ game.platforms.join(', ') }}</dd>
            </div>
            <div>
              <dt>Počet hráčov</dt>
              <dd>{{ game.minPlayers === game.maxPlayers ? game.minPlayers : `${game.minPlayers} – ${game.maxPlayers}` }}</dd>
            </div>
            <div>
              <dt>Cena na PC</dt>
              <dd>{{ game.isFree ? 'Zadarmo' : 'Platená' }}</dd>
            </div>
          </dl>
          <div class="actions">
            <button
              type="button"
              :class="isOwned ? 'button-secondary' : 'button-primary'"
              @click="store.toggleOwned(game.id)"
            >
              {{ isOwned ? 'Odobrať z knižnice' : 'Pridať do knižnice' }}
            </button>
            <button
              v-if="!isOwned"
              type="button"
              class="button-secondary"
              @click="store.toggleWishlist(game.id)"
            >
              {{ isWishlisted ? 'Odobrať z wishlistu' : 'Pridať do wishlistu' }}
            </button>
          </div>
        </div>
      </section>

      <section class="panel mt-4">
        <header class="section-heading">
          <h2>Kto má túto hru?</h2>
          <MatchBadge v-if="match">
            {{ match.ownedCount }} zo {{ match.playerCount }}
          </MatchBadge>
        </header>

        <div class="grid gap-3 min-[400px]:grid-cols-2 lg:grid-cols-4">
          <PlayerChip
            v-for="player in store.activePlayers"
            :key="player.id"
            :player="player"
            class="player-tile"
          >
            <template #detail>
              <span v-if="player.ownedGameIds.includes(game.id)" class="text-lime">Má hru</span>
              <span v-else>Nemá hru</span>
            </template>
          </PlayerChip>
        </div>
      </section>
    </template>
    <p v-else class="empty-state">Hra sa nenašla.</p>
  </div>
</template>
