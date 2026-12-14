<script setup lang="ts">
import GameCard from "../components/GameCard.vue";
import MatchBadge from "../components/MatchBadge.vue";
import PlayerChip from "../components/PlayerChip.vue";
import SectionHeading from "../components/SectionHeading.vue";
import { usePartyStore } from "../stores/party";
import { computed, ref } from "vue";

const store = usePartyStore();

const suggestedGameId = ref("");

const suggestedGame = computed(() => {
  return (
    store.commonGames.find((game) => game.id === suggestedGameId.value) ??
    store.commonGames[0]
  );
});

const pickAnotherGame = () => {
  const currentGameId = suggestedGame.value?.id;
  const otherGames = store.commonGames.filter((game) => game.id !== currentGameId);
  const randomIndex = Math.floor(Math.random() * otherGames.length);
  const nextGame = otherGames[randomIndex];
  if (nextGame) {
    suggestedGameId.value = nextGame.id;
  }
};
</script>

<template>
  <div>
    <SectionHeading>
      Čo si dnes zahráme<span class="text-lime">?</span>
      <template #description>Vyberte si z hier, ktoré máte v partii spoločné.</template>
    </SectionHeading>

    <div class="lobby-grid">
      <section class="lobby-feature" :class="suggestedGame && `cover-${suggestedGame.cover}`">
        <div v-if="suggestedGame" class="cover lobby-feature-art" aria-hidden="true">
          <img v-if="suggestedGame.coverUrl" :src="suggestedGame.coverUrl" alt="" />
          <span v-else>{{ suggestedGame.emoji }}</span>
        </div>

        <header class="section-heading">
          <h2>Tip pre partiu</h2>
          <MatchBadge v-if="suggestedGame">
            {{ store.activePlayers.length }} zo {{ store.activePlayers.length }}
          </MatchBadge>
        </header>

        <div v-if="suggestedGame" class="lobby-feature-copy">
          <h3 class="lobby-feature-title">{{ suggestedGame.title }}</h3>
          <p class="lobby-feature-description">{{ suggestedGame.description }}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <span class="tag">{{ suggestedGame.genre }}</span>
            <span class="tag">{{ suggestedGame.isFree ? 'Zadarmo' : 'Platená' }}</span>
          </div>
        </div>
        <p v-else class="text-sm text-muted">Partia nemá žiadnu spoločnú hru.</p>

        <div class="actions mt-5">
          <RouterLink
            v-if="suggestedGame"
            class="button-primary"
            :to="{ name: 'game-detail', params: { id: suggestedGame.id } }"
          >
            Pozrieť detail <span aria-hidden="true">↗</span>
          </RouterLink>
          <RouterLink v-else class="button-primary" :to="{ name: 'games' }">
            Prejsť do katalógu
          </RouterLink>
          <button
            v-if="suggestedGame"
            class="button-secondary"
            type="button"
            :disabled="store.commonGames.length < 2"
            @click="pickAnotherGame"
          >
            Vybrať inú
          </button>
        </div>
      </section>

      <section class="panel">
        <header class="section-heading">
          <h2>Vaša partia <span class="result-count">{{ store.activePlayers.length }}</span></h2>
          <RouterLink class="text-link" to="/partia">Spravovať →</RouterLink>
        </header>
        <div class="roster-grid">
          <PlayerChip
            v-for="player in store.activePlayers"
            :key="player.id"
            :player="player"
            class="player-tile"
          />
        </div>
      </section>
    </div>

    <section class="mt-8 sm:mt-10">
      <header class="section-heading">
        <h2>Hry, ktoré máte všetci <span class="result-count">{{ store.commonGames.length }}</span></h2>
        <RouterLink class="text-link" to="/hry">Celý katalóg →</RouterLink>
      </header>
      <div v-if="store.commonGames.length" class="game-grid game-grid--lobby">
        <GameCard v-for="game in store.commonGames" :key="game.id" :game="game">
          <template #meta>{{ game.genre }} · {{ game.platforms.join(', ') }}</template>
          <template #footer>
            <RouterLink class="text-link" :to="{ name: 'game-detail', params: { id: game.id } }">
              Detail hry →
            </RouterLink>
          </template>
        </GameCard>
      </div>
    </section>
  </div>
</template>
