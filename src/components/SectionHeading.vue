<template>
  <header class="page-heading">
    <div>
      <h1 class="page-title">
        <slot />
      </h1>
      <p class="page-description">
        <slot name="description" />
      </p>
    </div>
    <slot name="action" />
  </header>
</template>
