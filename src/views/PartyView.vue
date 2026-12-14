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
        <form class="party-form" @submit.prevent="handleAddPlayer">
          <label class="filter-label">
            <span class="field-label">Dostupní hráči</span>
            <span class="select-control">
              <select v-model="selectedPlayerId" class="filter-field">
                <option value="">{{ availablePlayers.length ? 'Vyber hráča' : 'Všetci sú v partii' }}</option>
                <option
                  v-for="player in availablePlayers"
                  :key="player.id"
                  :value="player.id"
                >
                  {{ player.name }}
                </option>
              </select>
            </span>
          </label>
          <button class="button-primary" type="submit" :disabled="!selectedPlayerId">
            + Pridať hráča
          </button>
        </form>
      </template>
    </SectionHeading>

    <div class="party-grid">
      <section class="panel">
        <header class="section-heading">
          <h2>Zostava <span class="result-count">{{ store.activePlayers.length }}</span></h2>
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
        <header class="section-heading">
          <h2>Najlepšie zhody</h2>
          <RouterLink class="text-link" to="/hry">Katalóg hier →</RouterLink>
        </header>

        <span
          v-if="bestMatches.length === 0"
          class="empty-state"
          >Nenašli sa vhodné hry pre túto zostavu.</span
        >
        <ul class="divide-y divide-line" v-else>
          <li
            v-for="match in bestMatches"
            :key="match.game.id"
            class="match-row"
          >
            <RouterLink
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
