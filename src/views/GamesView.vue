<script setup lang="ts">
import FilterBar from '../components/FilterBar.vue'
import GameCard from '../components/GameCard.vue'
import MatchBadge from '../components/MatchBadge.vue'
import SectionHeading from '../components/SectionHeading.vue'
</script>

<template>
  <div>
    <SectionHeading>
      Katalóg hier
      <template #description>Prezri si hry a zisti, koľkí z partie ich majú.</template>
    </SectionHeading>

    <FilterBar />

    <section>
      <h2 class="mb-4 text-xl font-bold">Hry pre partiu <span class="ml-1 text-sm font-normal text-muted">4 hry</span></h2>
      <div class="grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 lg:grid-cols-4">
        <GameCard class="cover-blue">
          <template #art>🚀</template>
          Rocket League
          <template #meta>Šport · PC</template>
          <template #footer>
            <MatchBadge>4 zo 4</MatchBadge>
            <RouterLink class="text-link" to="/hry/rocket-league">Detail →</RouterLink>
          </template>
        </GameCard>
        <GameCard class="cover-gold">
          <template #art>🍳</template>
          Overcooked! 2
          <template #meta>Kooperácia · PC</template>
          <template #footer><MatchBadge>4 zo 4</MatchBadge></template>
        </GameCard>
        <GameCard class="cover-red">
          <template #art>🛸</template>
          Among Us
          <template #meta>Party · PC</template>
          <template #footer><MatchBadge>4 zo 4</MatchBadge></template>
        </GameCard>
        <GameCard>
          <template #art>⛏️</template>
          Deep Rock Galactic
          <template #meta>Kooperácia · PC</template>
          <template #footer><span class="text-xs text-muted">3 zo 4</span></template>
        </GameCard>
      </div>
    </section>
  </div>
</template>
