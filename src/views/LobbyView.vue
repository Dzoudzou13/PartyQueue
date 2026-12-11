<script setup lang="ts">
import GameCard from '../components/GameCard.vue'
import MatchBadge from '../components/MatchBadge.vue'
import PlayerChip from '../components/PlayerChip.vue'
import SectionHeading from '../components/SectionHeading.vue'
</script>

<template>
  <div>
    <SectionHeading>
      Čo si dnes zahráme<span class="text-lime">?</span>
      <template #description>Vyberte si z hier, ktoré máte v partii spoločné.</template>
    </SectionHeading>

    <div class="grid gap-4 md:grid-cols-2">
      <section class="panel">
        <header class="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-bold">Vaša partia</h2>
          <RouterLink class="text-link" to="/partia">Zobraziť partiu →</RouterLink>
        </header>

        <div class="grid grid-cols-2 gap-3">
          <PlayerChip class="rounded-xl bg-raised p-2.5">
            <template #avatar>🎧</template>
            Jozef
            <template #detail>PC</template>
          </PlayerChip>
          <PlayerChip class="rounded-xl bg-raised p-2.5">
            <template #avatar>🧙</template>
            Marek
            <template #detail>PC</template>
          </PlayerChip>
          <PlayerChip class="rounded-xl bg-raised p-2.5">
            <template #avatar>🦊</template>
            Nika
            <template #detail>PC</template>
          </PlayerChip>
          <PlayerChip class="rounded-xl bg-raised p-2.5">
            <template #avatar>🤖</template>
            Tomáš
            <template #detail>PC</template>
          </PlayerChip>
        </div>

        <div class="mt-5 border-t border-line pt-4">
          <p class="mb-2 text-sm font-semibold">Preferencie na večer</p>
          <div class="flex flex-wrap gap-2">
            <span class="tag">PC</span>
            <span class="tag">Online multiplayer</span>
            <span class="tag">4 hráči</span>
          </div>
        </div>
      </section>

      <section class="panel bg-linear-to-br from-raised via-panel to-[#29213a]">
        <header class="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-bold">Tip pre partiu</h2>
          <MatchBadge>Hru majú 4 zo 4</MatchBadge>
        </header>

        <div class="cover-blue flex flex-wrap items-center gap-4">
          <div class="cover grid h-28 w-24 shrink-0 place-items-center rounded-xl text-4xl" aria-hidden="true">🚀</div>
          <div>
            <h3 class="text-2xl font-bold tracking-tight">Rocket League</h3>
            <p class="mt-1 text-sm text-muted">Futbal s autami.</p>
            <div class="mt-3 flex flex-wrap gap-2">
              <span class="tag">Šport</span>
              <span class="tag">Zadarmo</span>
            </div>
          </div>
        </div>

        <div class="mt-5 flex flex-wrap gap-2">
          <RouterLink class="button-primary" to="/hry/rocket-league">Pozrieť detail</RouterLink>
          <button class="button-secondary" type="button" disabled>Vybrať inú</button>
        </div>
      </section>
    </div>

    <section class="mt-9">
      <header class="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-xl font-bold">Hry, ktoré máte všetci</h2>
        <RouterLink class="text-link" to="/hry">Celý katalóg →</RouterLink>
      </header>

      <div class="grid gap-3 sm:grid-cols-3">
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
  </div>
</template>
