<script setup lang="ts">
import MatchBadge from "../components/MatchBadge.vue";
import PlayerChip from "../components/PlayerChip.vue";
import SectionHeading from "../components/SectionHeading.vue";
import { usePartyStore } from "../stores/party";
import { computed, ref } from "vue";

const store = usePartyStore();

const availablePlayers = computed(() =>
  store.players.filter(
    (player) => !store.activePlayers.some((active) => active.id === player.id),
  ),
);

const selectedPlayerId = ref("");

const handleAddPlayer = () => {
  if (!selectedPlayerId.value) return;
  store.addPlayer(selectedPlayerId.value);
  selectedPlayerId.value = "";
};

const handleRemovePlayer = (playerId: string) => {
  store.removePlayer(playerId);
};

const bestMatches = computed(() => {
  const matches = store.gameMatches
    .filter((match) => match.isSuitable === true && match.ownedCount > 0)
    .sort((a, b) => b.ownedCount - a.ownedCount);

  return matches;
});
</script>

<template>
  <div>
    <SectionHeading>
      Vaša partia
      <template #description
        >Pozri si, kto hrá a ktoré hry máte spoločné.</template
      >
      <template #action>
        <form @submit.prevent="handleAddPlayer">
          <select v-model="selectedPlayerId" class="input-secondary">
            <option value="">Vyberte hráča</option>
            <option
              v-for="player in availablePlayers"
              :key="player.id"
              :value="player.id"
            >
              {{ player.name }}
            </option>
          </select>
          <button class="button-secondary" type="submit">+ Pridať hráča</button>
        </form>
      </template>
    </SectionHeading>

    <div class="grid gap-4 md:grid-cols-2">
      <section class="panel">
        <header class="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-bold">Zostava</h2>
          <p class="text-sm text-muted">
            {{ store.activePlayers.length }} hráči
          </p>
        </header>

        <ul class="divide-y divide-line">
          <li
            v-for="player in store.activePlayers"
            :key="player.id"
            class="py-2.5"
          >
            <PlayerChip
              :player="player"
              :removable="player.id !== store.currentPlayer?.id"
              @remove="handleRemovePlayer(player.id)"
            >
              <template #avatar>{{ player.emoji }}</template>
              {{ player.name }}
              <template #detail>
                <span v-if="player.id === store.currentPlayer?.id"
                  >Hostiteľ ·
                </span>
                {{ player.platform }}
              </template>
            </PlayerChip>
          </li>
        </ul>
      </section>

      <section class="panel">
        <header class="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-bold">Najlepšie zhody</h2>
          <RouterLink class="text-link" to="/hry">Katalóg hier →</RouterLink>
        </header>

        <span
          v-if="bestMatches.length === 0"
          class="block rounded-xl border border-dashed border-line px-5 py-7 text-sm text-muted"
          >Nenašli sa vhodné hry pre túto zostavu.</span
        >
        <ul class="divide-y divide-line" v-else>
          <li
            v-for="match in bestMatches"
            :key="match.game.id"
            class="flex flex-wrap items-center justify-between gap-2 py-3"
          >
            <RouterLink
              class="text-sm font-bold hover:text-lime"
              :to="{ name: 'game-detail', params: { id: match.game.id } }"
              >{{ match.game.title }}</RouterLink
            >
            <MatchBadge
              >{{ match.ownedCount }} zo
              {{ store.activePlayers.length }}</MatchBadge
            >
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
