<script setup lang="ts">
import FilterBar from "../components/FilterBar.vue";
import GameCard from "../components/GameCard.vue";
import SectionHeading from "../components/SectionHeading.vue";
import { usePartyStore } from "../stores/party";
import { computed, ref } from "vue";

const store = usePartyStore();

const search = ref("");
const genre = ref("");
const platform = ref("");

const genres = computed(() => [
  ...new Set(store.games.map((game) => game.genre)),
]);
const platforms = computed(() => [
  ...new Set(store.games.flatMap((game) => game.platforms)),
]);

const filteredOwnedGames = computed(() => {
  const query = search.value.trim().toLowerCase();

  return store.ownedGames.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(query);
    const matchesGenre = !genre.value || game.genre === genre.value;
    const matchesPlatform =
      !platform.value || game.platforms.includes(platform.value);

    return matchesSearch && matchesGenre && matchesPlatform;
  });
});

const filteredWishlistGames = computed(() => {
  const query = search.value.trim().toLowerCase();

  return store.wishlistGames.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(query);
    const matchesGenre = !genre.value || game.genre === genre.value;
    const matchesPlatform =
      !platform.value || game.platforms.includes(platform.value);

    return matchesSearch && matchesGenre && matchesPlatform;
  });
});
</script>

<template>
  <div>
    <SectionHeading>
      Moja knižnica
      <template #description
        >Hry, ktoré máš k dispozícii na spoločný večer.</template
      >
      <template #action>
        <RouterLink class="button-primary" to="/hry"
          >Prejsť do katalógu</RouterLink
        >
      </template>
    </SectionHeading>

    <FilterBar
      enabled
      v-model:search="search"
      v-model:genre="genre"
      v-model:platform="platform"
      :genres="genres"
      :platforms="platforms"
    />

    <section>
      <h2 class="mb-4 text-xl font-bold">
        Vlastním
        <span class="ml-1 text-sm font-normal text-muted"
          >{{ filteredOwnedGames.length }} hry</span
        >
      </h2>
      <div class="grid gap-3 min-[400px]:grid-cols-2 lg:grid-cols-4">
        <GameCard
          v-for="game in filteredOwnedGames"
          :key="game.id"
          :game="game"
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

    <section class="mt-8">
      <h2 class="mb-4 text-xl font-bold">Chcem si zahrať</h2>
      <div
        v-if="filteredWishlistGames.length === 0"
        class="rounded-xl border border-dashed border-line px-5 py-7 text-sm text-muted"
      >
        V zozname želaní zatiaľ nemáš žiadnu hru.
      </div>
      <div v-else class="grid gap-3 min-[400px]:grid-cols-2 lg:grid-cols-4">
        <GameCard
          v-for="game in filteredWishlistGames"
          :key="game.id"
          :game="game"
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
