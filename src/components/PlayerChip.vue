<template>
  <div class="flex min-w-0 items-center gap-3">
    <span class="grid size-10 shrink-0 place-items-center rounded-lg bg-orchid/15 text-lg" aria-hidden="true">
      <slot name="avatar" />
    </span>
    <div class="min-w-0">
      <span class="block text-sm font-semibold"><slot /></span>
      <span class="block text-xs text-muted"><slot name="detail" /></span>
    </div>
  </div>
</template>
