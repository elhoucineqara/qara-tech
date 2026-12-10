<script lang="ts">
  import { onMount } from 'svelte';

  let canvas: HTMLCanvasElement;
  const COLORS = ['#1d4ed8', '#3b82f6', '#64748b'];

  onMount(() => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    type P = { x: number; y: number; vx: number; vy: number; c: string };
    let W = 0, H = 0, raf = 0, pts: P[] = [];
    const LINK = 150;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(110, Math.round((W * H) / 11000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        c: COLORS[Math.floor(Math.random() * COLORS.length)]
      }));
    }

    function frame() {
      ctx!.clearRect(0, 0, W, H);
      const dark = document.documentElement.classList.contains('dark');
      const lineA = dark ? 0.28 : 0.2;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        if (!reduce) {
          a.x = (a.x + a.vx + W) % W;
          a.y = (a.y + a.vy + H) % H;
        }
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
          if (d < LINK) {
            ctx!.globalAlpha = (1 - d / LINK) * lineA;
            ctx!.strokeStyle = a.c;
            ctx!.beginPath(); ctx!.moveTo(a.x, a.y); ctx!.lineTo(b.x, b.y); ctx!.stroke();
          }
        }
        ctx!.globalAlpha = dark ? 0.8 : 0.6;
        ctx!.fillStyle = a.c;
        ctx!.beginPath(); ctx!.arc(a.x, a.y, 2, 0, Math.PI * 2); ctx!.fill();
      }
      if (!reduce && !document.hidden) raf = requestAnimationFrame(frame);
    }

    const onVis = () => { if (!document.hidden && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); } };
    resize(); frame();
    window.addEventListener('resize', () => { resize(); if (reduce) frame(); });
    document.addEventListener('visibilitychange', onVis);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVis); };
  });
</script>

<canvas bind:this={canvas} class="fixed inset-0 -z-10 w-full h-full pointer-events-none" aria-hidden="true"></canvas>
