<script setup lang="ts">
import MatchBadge from '../components/MatchBadge.vue'
import PlayerChip from '../components/PlayerChip.vue'
import SectionHeading from '../components/SectionHeading.vue'
</script>

<template>
  <div>
    <SectionHeading>
      Vaša partia
      <template #description>Pozri si, kto hrá a ktoré hry máte spoločné.</template>
      <template #action>
        <button class="button-secondary" type="button" disabled>＋ Pridať hráča</button>
      </template>
    </SectionHeading>

    <div class="grid gap-4 md:grid-cols-2">
      <section class="panel">
        <header class="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-bold">Zostava</h2>
          <p class="text-sm text-muted">4 hráči</p>
        </header>

        <ul class="divide-y divide-line">
          <li class="py-2.5">
            <PlayerChip>
              <template #avatar>🎧</template>
              Jozef
              <template #detail>Hostiteľ · PC</template>
            </PlayerChip>
          </li>
          <li class="py-2.5">
            <PlayerChip>
              <template #avatar>🧙</template>
              Marek
              <template #detail>PC</template>
            </PlayerChip>
          </li>
          <li class="py-2.5">
            <PlayerChip>
              <template #avatar>🦊</template>
              Nika
              <template #detail>PC</template>
            </PlayerChip>
          </li>
          <li class="py-2.5">
            <PlayerChip>
              <template #avatar>🤖</template>
              Tomáš
              <template #detail>PC</template>
            </PlayerChip>
          </li>
        </ul>
      </section>

      <section class="panel">
        <header class="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-bold">Najlepšie zhody</h2>
          <RouterLink class="text-link" to="/hry">Katalóg hier →</RouterLink>
        </header>

        <ul class="divide-y divide-line">
          <li class="flex flex-wrap items-center justify-between gap-2 py-3">
            <RouterLink class="text-sm font-bold hover:text-lime" to="/hry/rocket-league">Rocket League</RouterLink>
            <MatchBadge>4 zo 4</MatchBadge>
          </li>
          <li class="flex flex-wrap items-center justify-between gap-2 py-3">
            <span class="text-sm font-bold">Overcooked! 2</span>
            <MatchBadge>4 zo 4</MatchBadge>
          </li>
          <li class="flex flex-wrap items-center justify-between gap-2 py-3">
            <span class="text-sm font-bold">Among Us</span>
            <MatchBadge>4 zo 4</MatchBadge>
          </li>
          <li class="flex flex-wrap items-center justify-between gap-2 py-3">
            <span class="text-sm font-bold">Deep Rock Galactic</span>
            <span class="text-xs text-muted">3 zo 4</span>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
