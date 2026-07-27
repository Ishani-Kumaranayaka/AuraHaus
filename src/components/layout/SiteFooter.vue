<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-rose-800 text-rose-50">
    <div class="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-3">
      <div>
        <p class="font-display text-xl font-semibold">Aura Rose</p>
        <p class="mt-3 max-w-xs text-sm leading-relaxed text-rose-100/80">
          Buy Original &amp; Premium Beauty Products from Aura Rose. Clean formulas,
          cruelty-free, made to make you glow.
        </p>
      </div>

      <div>
        <p class="text-sm font-semibold uppercase tracking-wide text-rose-200">Quick Links</p>
        <ul class="mt-3 space-y-2 text-sm text-rose-100/80">
          <li><a href="#" class="hover:text-white">Delivery Information</a></li>
          <li><a href="#" class="hover:text-white">Return Policy</a></li>
          <li><a href="#" class="hover:text-white">Store Locator</a></li>
          <li><a href="#" class="hover:text-white">Loyalty Program</a></li>
          <li><a href="#" class="hover:text-white">Privacy Policy</a></li>
          <li><a href="#" class="hover:text-white">Contact Us</a></li>
          <li><a href="#" class="hover:text-white">About Us</a></li>
        </ul>
      </div>

      <div>
        <p class="text-sm font-semibold uppercase tracking-wide text-rose-200">Contact Us</p>
        <ul class="mt-3 space-y-2 text-sm text-rose-100/80">
          <li>No. 125, Colombo Road, Anuradhapura, Sri Lanka</li>
          <li>+94 25 222 4567</li>
          <li>info@aurarose.lk</li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10 py-4 text-center text-xs text-rose-100/60">
      &copy; {{ year }} Aura Rose Cosmetics. Built for CS3404 &mdash; Mini Project.
    </div>
  </footer>
</template>
