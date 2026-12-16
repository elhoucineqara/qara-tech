<script lang="ts">
  /** Small bar chart for daily figures (SVG, no dependency). */
  export let values: number[] = [];
  export let labels: string[] = [];
  export let height = 96;
  export let color = '#2563eb';
  export let unit = '';

  $: max = Math.max(1, ...values);
  $: n = Math.max(values.length, 1);
  const W = 600;
  $: gap = 3;
  $: bw = (W - gap * (n - 1)) / n;
</script>

<svg viewBox="0 0 {W} {height}" class="w-full" style="height:{height}px" preserveAspectRatio="none" role="img" aria-label="Évolution">
  {#each values as v, i}
    {@const h = v === 0 ? 2 : Math.max(4, (v / max) * (height - 4))}
    <rect x={i * (bw + gap)} y={height - h} width={bw} height={h} rx="2" fill={color} opacity={v === 0 ? 0.18 : 0.85}>
      <title>{labels[i] ?? ''} : {v.toLocaleString('fr-FR')}{unit}</title>
    </rect>
  {/each}
</svg>
