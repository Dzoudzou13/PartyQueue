<template>
  <article class="flex min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-panel">
    <div class="cover grid h-32 place-items-center text-4xl sm:h-40" aria-hidden="true">
      <span class="relative drop-shadow-lg"><slot name="art" /></span>
    </div>
    <div class="flex grow flex-col items-start gap-1 p-4">
      <h3 class="font-bold leading-tight"><slot /></h3>
      <p class="text-sm text-muted"><slot name="meta" /></p>
      <div class="mt-auto flex w-full flex-wrap items-center justify-between gap-2 pt-3">
        <slot name="footer" />
      </div>
    </div>
  </article>
</template>
