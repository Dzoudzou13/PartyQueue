<script setup lang="ts">
import type { Player } from "@/types/partyqueue";

defineProps<{
  player?: Player;
  removable?: boolean;
}>();

const emit = defineEmits<{
  remove: [playerId: string];
}>();
</script>

<template>
  <div class="flex min-w-0 items-center gap-3">
    <span
      class="player-avatar"
      aria-hidden="true"
    >
      <slot name="avatar">{{ player?.emoji }}</slot>
    </span>

    <div class="min-w-0">
      <span class="block truncate text-sm font-bold">
        <slot>{{ player?.name }}</slot>
      </span>
      <span class="block text-xs text-muted">
        <slot name="detail">{{ player?.platform }}</slot>
      </span>
    </div>

    <button
      v-if="removable && player"
      type="button"
      class="player-remove"
      @click="emit('remove', player.id)"
    >
      Odobrať
    </button>
  </div>
</template>
