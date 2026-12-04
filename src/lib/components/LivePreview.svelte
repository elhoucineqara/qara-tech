<script lang="ts">
  import { onMount } from 'svelte';

  /** Live, non-interactive preview of a real site. The screenshot stays behind as a poster. */
  export let url: string;
  export let image: string;
  export let title: string;
  /** Only enable for sites that allow being framed. */
  export let embed = false;

  const W = 1280;
  let box: HTMLDivElement;
  let scale = 0.3;
  let boxH = 256;
  let show = false;
  let loaded = false;

  onMount(() => {
    if (!embed) return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      scale = r.width / W;
      boxH = r.height;
    });
    ro.observe(box);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          show = true;
          io.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    io.observe(box);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  });
</script>

<div bind:this={box} class="relative w-full h-full overflow-hidden bg-slate-100 dark:bg-slate-800">
  <img src={image} alt="{title} screenshot" class="absolute inset-0 w-full h-full object-cover object-top" loading="lazy" />
  {#if embed && show}
    <iframe
      src={url}
      title="{title} live preview"
      loading="lazy"
      tabindex="-1"
      aria-hidden="true"
      sandbox="allow-scripts allow-same-origin"
      referrerpolicy="no-referrer"
      on:load={() => (loaded = true)}
      class="absolute top-0 left-0 border-0 pointer-events-none origin-top-left bg-white transition-opacity duration-500 {loaded ? 'opacity-100' : 'opacity-0'}"
      style="width:{W}px;height:{boxH / scale}px;transform:scale({scale});"
    ></iframe>
  {/if}
  <a href={url} target="_blank" rel="noopener noreferrer" class="absolute inset-0" aria-label="Open {title}"></a>
  {#if embed && loaded}
    <span class="absolute top-2 right-2 inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-slate-900/80 text-white text-[10px] font-semibold uppercase tracking-wide pointer-events-none">
      <span class="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span> Live
    </span>
  {/if}
</div>
