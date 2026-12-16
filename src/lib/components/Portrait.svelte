<script lang="ts">
  export let src = '/images/el-houcine-qara.webp';
  export let alt = 'El Houcine QARA';
  /** Tailwind size classes of the round frame */
  export let size = 'w-60 h-60 sm:w-72 sm:h-72';
  export let loading: 'lazy' | 'eager' = 'eager';
</script>

<div class="relative {size}">
  <!-- soft glow -->
  <div class="absolute -inset-6 rounded-full bg-blue-500/20 dark:bg-blue-500/25 blur-3xl" aria-hidden="true"></div>
  <!-- outer rings -->
  <div class="absolute -inset-3 rounded-full border border-blue-500/25 dark:border-blue-400/25" aria-hidden="true"></div>
  <div class="absolute -inset-7 rounded-full border border-dashed border-blue-500/15 dark:border-blue-400/15" aria-hidden="true"></div>
  <!-- disc -->
  <div
    class="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-700 shadow-2xl shadow-blue-600/30 ring-4 ring-white/70 dark:ring-slate-900/70"
    aria-hidden="true"
  ></div>
  <div class="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.35),transparent_55%)]" aria-hidden="true"></div>
  <!-- accent dots -->
  <span class="absolute -top-1 right-6 w-3 h-3 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50" aria-hidden="true"></span>
  <span class="absolute bottom-10 -left-5 w-2.5 h-2.5 rounded-full bg-indigo-400" aria-hidden="true"></span>
  <!-- person: head rises above the disc, body is cut by its round bottom -->
  <div class="absolute inset-0" style="clip-path: inset(-35% 0 0 0 round 0 0 50% 50%)">
    <img
      {src}
      {alt}
      width="320"
      height="320"
      {loading}
      class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[112%] max-w-none h-auto"
    />
  </div>
</div>
