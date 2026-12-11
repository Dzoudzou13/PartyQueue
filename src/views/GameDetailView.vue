<script setup lang="ts">
import MatchBadge from '../components/MatchBadge.vue'
import PlayerChip from '../components/PlayerChip.vue'
import SectionHeading from '../components/SectionHeading.vue'
</script>

<template>
  <div>
    <RouterLink class="text-link mb-5 inline-block" to="/hry">← Späť na katalóg</RouterLink>

    <section class="panel cover-blue grid gap-5 sm:grid-cols-[minmax(10rem,15rem)_1fr] sm:gap-8">
      <div class="cover grid min-h-40 place-items-center rounded-xl text-6xl" aria-hidden="true">🚀</div>
      <div>
        <SectionHeading class="mb-4">
          Rocket League
          <template #description>Futbal s autami v krátkych online zápasoch.</template>
        </SectionHeading>

        <dl class="mb-5 flex flex-wrap gap-x-7 gap-y-3">
          <div>
            <dt class="text-xs text-muted">Žáner</dt>
            <dd class="text-sm font-bold">Šport</dd>
          </div>
          <div>
            <dt class="text-xs text-muted">Platforma partie</dt>
            <dd class="text-sm font-bold">PC</dd>
          </div>
          <div>
            <dt class="text-xs text-muted">Cena</dt>
            <dd class="text-sm font-bold">Zadarmo</dd>
          </div>
        </dl>
        <RouterLink class="button-secondary" to="/moja-kniznica">V tvojej knižnici →</RouterLink>
      </div>
    </section>

    <section class="panel mt-4">
      <header class="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-lg font-bold">Kto má túto hru?</h2>
        <MatchBadge>4 zo 4</MatchBadge>
      </header>

      <div class="grid gap-3 min-[400px]:grid-cols-2 lg:grid-cols-4">
        <PlayerChip class="rounded-xl bg-raised p-2.5">
          <template #avatar>🎧</template>
          Jozef
          <template #detail>Má hru</template>
        </PlayerChip>
        <PlayerChip class="rounded-xl bg-raised p-2.5">
          <template #avatar>🧙</template>
          Marek
          <template #detail>Má hru</template>
        </PlayerChip>
        <PlayerChip class="rounded-xl bg-raised p-2.5">
          <template #avatar>🦊</template>
          Nika
          <template #detail>Má hru</template>
        </PlayerChip>
        <PlayerChip class="rounded-xl bg-raised p-2.5">
          <template #avatar>🤖</template>
          Tomáš
          <template #detail>Má hru</template>
        </PlayerChip>
      </div>
    </section>
  </div>
</template>
