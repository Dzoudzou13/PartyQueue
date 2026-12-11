<template>
  <!-- Nadpis už zdieľajú všetky podstránky cez sloty. Pri výmene dát
       pokračuj v používaní slotov description a action podľa potreby. -->
  <header class="mb-7 flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 class="text-3xl leading-tight font-bold tracking-tight sm:text-5xl">
        <slot />
      </h1>
      <p class="mt-2 max-w-xl text-sm leading-6 text-muted sm:text-base">
        <slot name="description" />
      </p>
    </div>
    <slot name="action" />
  </header>
</template>
