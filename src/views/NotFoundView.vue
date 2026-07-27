<script setup lang="ts"></script>

<template>
  <div class="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
    <p class="font-display text-6xl font-semibold text-rose-200">404</p>
    <h1 class="mt-2 text-xl font-semibold text-ink">Page not found</h1>
    <p class="mt-2 text-sm text-ink/60">The page you're looking for doesn't exist.</p>
    <RouterLink to="/" class="mt-6 rounded-full bg-rose-700 px-6 py-2 text-sm font-semibold text-white hover:bg-rose-600">
      Back to Home
    </RouterLink>
  </div>
</template>
