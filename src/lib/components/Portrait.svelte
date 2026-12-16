<script lang="ts">
  import { onMount } from 'svelte';

  export let src = '/images/el-houcine-qara.webp';
  export let alt = 'El Houcine QARA';
  /** Tailwind size classes of the round frame */
  export let size = 'w-60 h-60 sm:w-72 sm:h-72';
  export let loading: 'lazy' | 'eager' = 'eager';

  let el: HTMLDivElement;
  let nx = 0; // cursor position relative to the portrait, -1 (left) to 1 (right)
  let ny = 0;
  let enabled = false;
  let frame = 0;

  onMount(() => {
    // Hover-capable pointers only, and respect the reduced-motion setting.
    enabled = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return () => cancelAnimationFrame(frame);
  });

  function move(e: PointerEvent) {
    if (!enabled || !el || e.pointerType === 'touch') return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      nx = Math.max(-1, Math.min(1, (clientX - cx) / (window.innerWidth / 2)));
      ny = Math.max(-1, Math.min(1, (clientY - cy) / (window.innerHeight / 2)));
    });
  }

  function reset() {
    nx = 0;
    ny = 0;
  }
</script>

<svelte:window on:pointermove={move} on:blur={reset} on:pointerout={(e) => !e.relatedTarget && reset()} />

<div class="relative {size}" style="perspective: 900px">
  <div
    bind:this={el}
    class="relative w-full h-full ease-out"
    style="transform-style: preserve-3d; transform: rotateX({-ny * 9}deg) rotateY({nx * 11}deg); transition: transform 0.25s ease-out"
  >
    <!-- soft glow (moves against the cursor) -->
    <div
      class="absolute -inset-6 rounded-full bg-blue-500/20 dark:bg-blue-500/25 blur-3xl"
      style="transform: translate({-nx * 14}px, {-ny * 14}px); transition: transform 0.3s ease-out"
      aria-hidden="true"
    ></div>
    <!-- outer rings -->
    <div
      class="absolute -inset-3 rounded-full border border-blue-500/25 dark:border-blue-400/25"
      style="transform: translate({-nx * 8}px, {-ny * 8}px); transition: transform 0.3s ease-out"
      aria-hidden="true"
    ></div>
    <div
      class="absolute -inset-7 rounded-full border border-dashed border-blue-500/15 dark:border-blue-400/15"
      style="transform: translate({-nx * 14}px, {-ny * 14}px); transition: transform 0.3s ease-out"
      aria-hidden="true"
    ></div>
    <!-- disc -->
    <div
      class="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-700 shadow-2xl shadow-blue-600/30 ring-4 ring-white/70 dark:ring-slate-900/70"
      aria-hidden="true"
    ></div>
    <!-- light that follows the cursor -->
    <div
      class="absolute inset-0 rounded-full"
      style="background: radial-gradient(circle at {50 + nx * 38}% {50 + ny * 38}%, rgba(255,255,255,0.4), transparent 55%); transition: background 0.2s ease-out"
      aria-hidden="true"
    ></div>
    <!-- accent dots -->
    <span
      class="absolute -top-1 right-6 w-3 h-3 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50"
      style="transform: translate({nx * 16}px, {ny * 16}px); transition: transform 0.3s ease-out"
      aria-hidden="true"
    ></span>
    <span
      class="absolute bottom-10 -left-5 w-2.5 h-2.5 rounded-full bg-indigo-400"
      style="transform: translate({nx * 20}px, {ny * 20}px); transition: transform 0.3s ease-out"
      aria-hidden="true"
    ></span>
    <!-- person: head rises above the disc, body is cut by its round bottom; shifts slightly with the cursor -->
    <div class="absolute inset-0" style="clip-path: inset(-35% 0 0 0 round 0 0 50% 50%)">
      <img
        {src}
        {alt}
        width="320"
        height="320"
        {loading}
        class="absolute bottom-0 left-1/2 w-[112%] max-w-none h-auto"
        style="transform: translateX(calc(-50% + {nx * 7}px)) translateY({ny * 4}px); transition: transform 0.2s ease-out"
      />
    </div>
  </div>
</div>
