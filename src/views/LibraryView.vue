<script setup lang="ts">
import FilterBar from '../components/FilterBar.vue'
import GameCard from '../components/GameCard.vue'
import SectionHeading from '../components/SectionHeading.vue'
</script>

<template>
  <div>
    <SectionHeading>
      Moja knižnica
      <template #description>Hry, ktoré máš k dispozícii na spoločný večer.</template>
      <template #action>
        <RouterLink class="button-primary" to="/hry">Prejsť do katalógu</RouterLink>
      </template>
    </SectionHeading>

    <FilterBar />

    <section>
      <h2 class="mb-4 text-xl font-bold">Vlastním <span class="ml-1 text-sm font-normal text-muted">3 hry</span></h2>
      <div class="grid gap-3 min-[400px]:grid-cols-2 lg:grid-cols-4">
        <GameCard class="cover-blue">
          <template #art>🚀</template>
          Rocket League
          <template #meta>Šport · PC</template>
          <template #footer><RouterLink class="text-link" to="/hry/rocket-league">Detail hry →</RouterLink></template>
        </GameCard>
        <GameCard class="cover-gold">
          <template #art>🍳</template>
          Overcooked! 2
          <template #meta>Kooperácia · PC</template>
          <template #footer><span class="text-xs text-muted">Hru majú 4 zo 4</span></template>
        </GameCard>
        <GameCard class="cover-red">
          <template #art>🛸</template>
          Among Us
          <template #meta>Party · PC</template>
          <template #footer><span class="text-xs text-muted">Hru majú 4 zo 4</span></template>
        </GameCard>
      </div>
    </section>

    <section class="mt-8">
      <h2 class="mb-4 text-xl font-bold">Chcem si zahrať</h2>
      <div class="rounded-xl border border-dashed border-line px-5 py-7 text-sm text-muted">
        V zozname želaní zatiaľ nemáš žiadnu hru.
      </div>
    </section>
  </div>
</template>
