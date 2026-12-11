<script setup lang="ts">
import { computed, ref } from 'vue'
import { VAlert } from 'vuetify/components/VAlert'
import FilterBar from '../components/FilterBar.vue'
import GameCard from '../components/GameCard.vue'
import MatchBadge from '../components/MatchBadge.vue'
import SectionHeading from '../components/SectionHeading.vue'
import { usePartyStore } from '../stores/party'

const store = usePartyStore()

const search = ref('')

const genre = ref('')
const platform = ref('')

const genres = computed(() => [...new Set(store.games.map((game) => game.genre))])
const platforms = computed(() => [...new Set(store.games.flatMap((game) => game.platforms))])

const filteredMatches = computed(() => {
  const query = search.value.trim().toLowerCase()

  return store.gameMatches.filter(({ game }) => {
    const matchesSearch = game.title.toLowerCase().includes(query)
    const matchesGenre = !genre.value || game.genre === genre.value
    const matchesPlatform = !platform.value || game.platforms.includes(platform.value)

    return matchesSearch && matchesGenre && matchesPlatform
  })
})
</script>

<template>
  <div>
    <SectionHeading>
      Katalóg hier
      <template #description>Prezri si hry a zisti, koľkí z partie ich majú.</template>
    </SectionHeading>

    <FilterBar enabled v-model:search="search" v-model:genre="genre" v-model:platform="platform" :genres="genres"
      :platforms="platforms" />

    <section>
      <h2 class="mb-4 text-xl font-bold">
        Hry pre partiu
        <span class="ml-1 text-sm font-normal text-muted">
          ({{ filteredMatches.length }})
        </span>
      </h2>

      <VAlert
        v-if="filteredMatches.length === 0"
        color="#a8b6c8"
        variant="tonal"
        density="compact"
      >
        Nenašli sa žiadne hry
      </VAlert>
      <div v-else class="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 lg:grid-cols-4">
        <GameCard v-for="match in filteredMatches" :key="match.game.id" :game="match.game">
          <template #meta>
            {{ match.game.genre }} · {{ match.game.platforms.join(', ') }}
          </template>

          <template #footer>
            <MatchBadge>{{ match.ownedCount }} zo {{ match.playerCount }}</MatchBadge>
            <RouterLink class="text-link" :to="{ name: 'game-detail', params: { id: match.game.id } }">
              Detail →
            </RouterLink>
          </template>
        </GameCard>
      </div>
    </section>
  </div>
</template>
