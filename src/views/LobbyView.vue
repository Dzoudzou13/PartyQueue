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
      <template #description
        >Vyberte si z hier, ktoré máte v partii spoločné.</template
      >
    </SectionHeading>

    <div class="grid gap-4 md:grid-cols-2">
      <section class="panel">
        <header class="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-bold">Vaša partia</h2>
          <RouterLink class="text-link" to="/partia"
            >Zobraziť partiu →</RouterLink
          >
        </header>

        <div class="grid grid-cols-2 gap-3">
          <PlayerChip
            v-for="player in store.activePlayers"
            :key="player.id"
            :player="player"
            class="rounded-xl bg-raised p-2.5"
          />
        </div>

        <div class="mt-5 border-t border-line pt-4">
          <p class="mb-2 text-sm font-semibold">Preferencie na večer</p>
          <div class="flex flex-wrap gap-2">
            <span class="tag">PC</span>
            <span class="tag">Online multiplayer</span>
            <span class="tag">{{ store.activePlayers.length }} v partii</span>
          </div>
        </div>
      </section>

      <section class="panel bg-linear-to-br from-raised via-panel to-[#29213a]">
        <header class="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-bold">Tip pre partiu</h2>
          <MatchBadge v-if="suggestedGame">
            {{ store.activePlayers.length }} zo {{ store.activePlayers.length }}
          </MatchBadge>
        </header>

        <div
          class="cover-blue flex flex-wrap items-center gap-4"
          v-if="suggestedGame"
        >
          <div
            class="cover grid h-28 w-24 shrink-0 place-items-center rounded-xl text-4xl"
            aria-hidden="true"
          >
            <img
              v-if="suggestedGame.coverUrl"
              :src="suggestedGame.coverUrl"
              alt=""
              class="h-full w-full object-cover"
            />
            <span v-else class="relative drop-shadow-lg">{{ suggestedGame.emoji }}</span>
          </div>
          <div>
            <h3 class="text-2xl font-bold tracking-tight">
              {{ suggestedGame.title }}
            </h3>
            <p class="mt-1 text-sm text-muted">
              {{ suggestedGame.description }}
            </p>
            <div class="mt-3 flex flex-wrap gap-2">
              <span class="tag">{{ suggestedGame.genre }}</span>
              <span class="tag">{{ suggestedGame.isFree ? 'Zadarmo' : 'Platená' }}</span>
            </div>
          </div>
        </div>

        <span
          v-else
          class="block rounded-xl border border-dashed border-line px-5 py-7 text-sm text-muted"
          >Partia nemá žiadnu spoločnú hru.</span
        >

        <div class="mt-5 flex flex-wrap gap-2">
          <RouterLink
            v-if="suggestedGame"
            class="button-primary"
            :to="{ name: 'game-detail', params: { id: suggestedGame.id } }"
          >
            Pozrieť detail
          </RouterLink>
          <RouterLink v-else class="button-primary" :to="{ name: 'games' }">
            Prejsť do katalógu
          </RouterLink>
          <button
            class="button-secondary"
            type="button"
            :disabled="store.commonGames.length < 2"
            @click="pickAnotherGame"
          >
            Vybrať inú
          </button>
        </div>
      </section>
    </div>

    <section class="mt-9">
      <header class="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-xl font-bold">Hry, ktoré máte všetci</h2>
        <RouterLink class="text-link" to="/hry">Celý katalóg →</RouterLink>
      </header>

      <div class="grid gap-3 sm:grid-cols-3">
        <GameCard
          v-for="game in store.commonGames"
          :key="game.id"
          :game="game"
          class="cover-blue"
        >
          <template #meta
            >{{ game.genre }} · {{ game.platforms.join(", ") }}</template
          >
          <template #footer>
            <RouterLink
              class="text-link"
              :to="{ name: 'game-detail', params: { id: game.id } }"
              >Detail hry →
            </RouterLink>
          </template>
        </GameCard>
      </div>
    </section>
  </div>
</template>
