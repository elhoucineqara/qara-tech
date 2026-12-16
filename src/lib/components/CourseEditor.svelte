<script lang="ts">
  import { goto } from '$app/navigation';
  import { slugify } from '$lib/utils/articles';
  import type { StoredCourse } from '$lib/server/learn-courses';

  /** Existing course to edit; null to create one. */
  export let course: StoredCourse | null = null;

  const blankQ = () => ({ q: '', options: ['', ''], answer: 0, explain: '' });
  const blankLesson = () => ({ slug: '', title: '', summary: '', minutes: 10, video: '', content: '', exercise: null as null | { prompt: string; solution: string }, quiz: [blankQ()] as any[], open: true });
  const blankModule = () => ({ slug: '', title: '', summary: '', lessons: [blankLesson()], quiz: [] as any[], open: true });

  const isNew = !course;
  let f: any = course
    ? {
        ...structuredClone(course),
        image: course.image ?? '',
        outcomes: course.outcomes.join('\n'),
        modules: structuredClone(course.modules).map((m: any) => ({
          ...m, quiz: m.quiz ?? [], open: false,
          lessons: m.lessons.map((l: any) => ({ ...l, video: l.video ?? '', exercise: l.exercise ?? null, open: false }))
        }))
      }
    : { slug: '', title: '', description: '', level: '', icon: 'fa-solid fa-graduation-cap', image: '', outcomes: '', prerequisites: '', published: false, modules: [blankModule()] };
  let slugTouched = !isNew;
  let saving = false;
  let msg = '';
  let err = '';

  $: if (isNew && !slugTouched) f.slug = slugify(f.title).slice(0, 40);

  const clean = () => ({
    ...f,
    modules: f.modules.map(({ open, ...m }: any) => ({
      ...m,
      lessons: m.lessons.map(({ open: o, ...l }: any) => l)
    }))
  });

  async function save(publish?: boolean) {
    err = msg = '';
    if (publish !== undefined) f.published = publish;
    saving = true;
    try {
      const res = await fetch(isNew ? '/api/admin/learning/manage' : `/api/admin/learning/manage/${course!.slug}`, {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(clean())
      });
      if (res.status === 401) return void (await goto('/admin'));
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Enregistrement impossible');
      if (isNew) await goto(`/admin/learning/formations/${data.course.slug}`);
      else msg = 'Enregistré';
    } catch (e) {
      err = (e as Error).message;
    } finally {
      saving = false;
    }
  }

  async function remove() {
    if (!course || !confirm(`Supprimer définitivement « ${course.title} » ?`)) return;
    const res = await fetch(`/api/admin/learning/manage/${course.slug}`, { method: 'DELETE' });
    if (res.ok) await goto('/admin/learning/formations');
    else err = 'Suppression impossible';
  }

  const without = (a: any[], i: number) => a.filter((_x: any, k: number) => k !== i);
  const move = (arr: any[], i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= arr.length) return arr;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    return arr;
  };
  const input = 'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100';
  const label = 'block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1';
  const card = 'rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-5';
  const iconBtn = 'px-2 py-1 text-xs rounded border border-slate-300 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white';
</script>


<div class="space-y-6">
  <div class={card}>
    <div class="grid md:grid-cols-2 gap-4">
      <div><label class={label} for="c-title">Titre</label><input id="c-title" class={input} bind:value={f.title} placeholder="Python" /></div>
      <div>
        <label class={label} for="c-slug">Identifiant (URL)</label>
        <input id="c-slug" class={input} bind:value={f.slug} on:input={() => (slugTouched = true)} disabled={!isNew} placeholder="python" />
      </div>
      <div class="md:col-span-2"><label class={label} for="c-desc">Description</label><textarea id="c-desc" rows="3" class={input} bind:value={f.description}></textarea></div>
      <div><label class={label} for="c-level">Niveau</label><input id="c-level" class={input} bind:value={f.level} placeholder="Débutant" /></div>
      <div><label class={label} for="c-icon">Icône FontAwesome</label><input id="c-icon" class={input} bind:value={f.icon} /></div>
      <div class="md:col-span-2"><label class={label} for="c-img">Image de couverture (URL https://, facultatif)</label><input id="c-img" class={input} bind:value={f.image} placeholder="https://…/cours.jpg" /></div>
      <div class="md:col-span-2"><label class={label} for="c-out">Ce que vous allez apprendre (une ligne par point)</label><textarea id="c-out" rows="4" class={input} bind:value={f.outcomes}></textarea></div>
      <div class="md:col-span-2"><label class={label} for="c-pre">Prérequis</label><input id="c-pre" class={input} bind:value={f.prerequisites} /></div>
    </div>
  </div>

  {#each f.modules as m, mi (mi)}
    <div class={card}>
      <div class="flex items-center gap-2 mb-3">
        <button type="button" class="flex-1 text-left font-bold text-slate-900 dark:text-white" on:click={() => (m.open = !m.open)}>
          <i class="fa-solid fa-chevron-{m.open ? 'down' : 'right'} text-[10px] text-slate-500 mr-2"></i>Module {mi + 1} : {m.title || 'Sans titre'}
          <span class="ml-2 text-xs font-normal text-slate-500">{m.lessons.length} leçon{m.lessons.length > 1 ? 's' : ''}</span>
        </button>
        <button type="button" class={iconBtn} on:click={() => (f.modules = move(f.modules, mi, -1))} aria-label="Monter">↑</button>
        <button type="button" class={iconBtn} on:click={() => (f.modules = move(f.modules, mi, 1))} aria-label="Descendre">↓</button>
        <button type="button" class="{iconBtn} hover:!text-red-600" on:click={() => confirm('Supprimer ce module et ses leçons ?') && (f.modules = without(f.modules, mi))} aria-label="Supprimer"><i class="fa-solid fa-trash"></i></button>
      </div>
      {#if m.open}
        <div class="grid md:grid-cols-3 gap-3 mb-4">
          <div><label class={label} for="m-t{mi}">Titre</label><input id="m-t{mi}" class={input} bind:value={m.title} on:blur={() => { if (!m.slug) m.slug = slugify(m.title).slice(0, 40); }} /></div>
          <div><label class={label} for="m-s{mi}">Identifiant</label><input id="m-s{mi}" class={input} bind:value={m.slug} /></div>
          <div><label class={label} for="m-r{mi}">Résumé</label><input id="m-r{mi}" class={input} bind:value={m.summary} /></div>
        </div>

        <div class="space-y-3">
          {#each m.lessons as l, li (li)}
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
              <div class="flex items-center gap-2">
                <button type="button" class="flex-1 text-left text-sm font-semibold text-slate-800 dark:text-slate-100" on:click={() => (l.open = !l.open)}>
                  <i class="fa-solid fa-chevron-{l.open ? 'down' : 'right'} text-[10px] text-slate-500 mr-2"></i>{li + 1}. {l.title || 'Sans titre'}
                  <span class="ml-2 text-xs font-normal text-slate-500">{l.minutes} min · {l.quiz.length} question{l.quiz.length > 1 ? 's' : ''}</span>
                </button>
                <button type="button" class={iconBtn} on:click={() => (m.lessons = move(m.lessons, li, -1))} aria-label="Monter">↑</button>
                <button type="button" class={iconBtn} on:click={() => (m.lessons = move(m.lessons, li, 1))} aria-label="Descendre">↓</button>
                <button type="button" class="{iconBtn} hover:!text-red-600" on:click={() => confirm('Supprimer cette leçon ?') && (m.lessons = without(m.lessons, li))} aria-label="Supprimer"><i class="fa-solid fa-trash"></i></button>
              </div>
              {#if l.open}
                <div class="grid md:grid-cols-4 gap-3 mt-4">
                  <div class="md:col-span-2"><label class={label} for="l-t{mi}-{li}">Titre</label><input id="l-t{mi}-{li}" class={input} bind:value={l.title} on:blur={() => { if (!l.slug) l.slug = slugify(l.title).slice(0, 40); }} /></div>
                  <div><label class={label} for="l-s{mi}-{li}">Identifiant</label><input id="l-s{mi}-{li}" class={input} bind:value={l.slug} /></div>
                  <div><label class={label} for="l-m{mi}-{li}">Durée (min)</label><input id="l-m{mi}-{li}" type="number" min="1" class={input} bind:value={l.minutes} /></div>
                  <div class="md:col-span-3"><label class={label} for="l-r{mi}-{li}">Résumé</label><input id="l-r{mi}-{li}" class={input} bind:value={l.summary} /></div>
                  <div><label class={label} for="l-v{mi}-{li}">Vidéo YouTube (id)</label><input id="l-v{mi}-{li}" class={input} bind:value={l.video} placeholder="dQw4w9WgXcQ" /></div>
                  <div class="md:col-span-4"><label class={label} for="l-c{mi}-{li}">Contenu (Markdown, sections avec « ## »)</label><textarea id="l-c{mi}-{li}" rows="14" class="{input} font-mono" bind:value={l.content}></textarea></div>
                </div>

                <div class="mt-4">
                  {#if l.exercise}
                    <div class="grid md:grid-cols-2 gap-3">
                      <div><label class={label} for="e-p{mi}-{li}">Exercice : énoncé</label><textarea id="e-p{mi}-{li}" rows="4" class={input} bind:value={l.exercise.prompt}></textarea></div>
                      <div><label class={label} for="e-s{mi}-{li}">Solution (Markdown)</label><textarea id="e-s{mi}-{li}" rows="4" class="{input} font-mono" bind:value={l.exercise.solution}></textarea></div>
                    </div>
                    <button type="button" class="mt-2 text-xs text-red-600" on:click={() => (l.exercise = null)}>Retirer l'exercice</button>
                  {:else}
                    <button type="button" class="text-xs text-blue-600 dark:text-blue-400" on:click={() => (l.exercise = { prompt: '', solution: '' })}><i class="fa-solid fa-plus mr-1"></i>Ajouter un exercice</button>
                  {/if}
                </div>

                <div class="mt-4">
                  <p class={label}>Quiz de la leçon</p>
                  {#each l.quiz as q, qi (qi)}
                    <div class="rounded-lg bg-slate-50 dark:bg-slate-950/50 p-3 mb-2 space-y-2">
                      <div class="flex gap-2"><input class={input} placeholder="Question" bind:value={q.q} /><button type="button" class="{iconBtn} hover:!text-red-600" on:click={() => (l.quiz = without(l.quiz, qi))} aria-label="Supprimer la question"><i class="fa-solid fa-trash"></i></button></div>
                      {#each q.options as _o, oi (oi)}
                        <div class="flex items-center gap-2">
                          <input type="radio" name="a{mi}-{li}-{qi}" checked={q.answer === oi} on:change={() => (q.answer = oi)} title="Bonne réponse" />
                          <input class={input} placeholder="Réponse {oi + 1}" bind:value={q.options[oi]} />
                          {#if q.options.length > 2}<button type="button" class={iconBtn} on:click={() => { q.options = without(q.options, oi); if (q.answer >= q.options.length) q.answer = 0; l.quiz = l.quiz; }} aria-label="Retirer">×</button>{/if}
                        </div>
                      {/each}
                      {#if q.options.length < 6}<button type="button" class="text-xs text-blue-600 dark:text-blue-400" on:click={() => { q.options = [...q.options, '']; }}>+ réponse</button>{/if}
                      <input class={input} placeholder="Explication (affichée après la réponse)" bind:value={q.explain} />
                    </div>
                  {/each}
                  <button type="button" class="text-xs text-blue-600 dark:text-blue-400" on:click={() => (l.quiz = [...l.quiz, blankQ()])}><i class="fa-solid fa-plus mr-1"></i>Ajouter une question</button>
                </div>
              {/if}
            </div>
          {/each}
        </div>
        <button type="button" class="mt-3 text-sm text-blue-600 dark:text-blue-400" on:click={() => (m.lessons = [...m.lessons, blankLesson()])}><i class="fa-solid fa-plus mr-1"></i>Ajouter une leçon</button>

        <div class="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800">
          <p class={label}>Quiz de fin de module (facultatif)</p>
          {#each m.quiz as q, qi (qi)}
            <div class="rounded-lg bg-slate-50 dark:bg-slate-950/50 p-3 mb-2 space-y-2">
              <div class="flex gap-2"><input class={input} placeholder="Question" bind:value={q.q} /><button type="button" class="{iconBtn} hover:!text-red-600" on:click={() => (m.quiz = without(m.quiz, qi))} aria-label="Supprimer la question"><i class="fa-solid fa-trash"></i></button></div>
              {#each q.options as _o, oi (oi)}
                <div class="flex items-center gap-2">
                  <input type="radio" name="mq{mi}-{qi}" checked={q.answer === oi} on:change={() => (q.answer = oi)} title="Bonne réponse" />
                  <input class={input} placeholder="Réponse {oi + 1}" bind:value={q.options[oi]} />
                  {#if q.options.length > 2}<button type="button" class={iconBtn} on:click={() => { q.options = without(q.options, oi); if (q.answer >= q.options.length) q.answer = 0; m.quiz = m.quiz; }} aria-label="Retirer">×</button>{/if}
                </div>
              {/each}
              {#if q.options.length < 6}<button type="button" class="text-xs text-blue-600 dark:text-blue-400" on:click={() => { q.options = [...q.options, '']; }}>+ réponse</button>{/if}
              <input class={input} placeholder="Explication" bind:value={q.explain} />
            </div>
          {/each}
          <button type="button" class="text-xs text-blue-600 dark:text-blue-400" on:click={() => (m.quiz = [...m.quiz, blankQ()])}><i class="fa-solid fa-plus mr-1"></i>Ajouter une question</button>
        </div>
      {/if}
    </div>
  {/each}
  <button type="button" class="text-sm text-blue-600 dark:text-blue-400" on:click={() => (f.modules = [...f.modules, blankModule()])}><i class="fa-solid fa-plus mr-1"></i>Ajouter un module</button>

  <div class="sticky bottom-0 -mx-1 px-1 py-3 bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur flex flex-wrap items-center gap-3">
    <button class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold disabled:opacity-50" disabled={saving} on:click={() => save()}>{saving ? 'Enregistrement…' : 'Enregistrer'}</button>
    <button class="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-200 disabled:opacity-50" disabled={saving} on:click={() => save(!f.published)}>{f.published ? 'Dépublier' : 'Enregistrer et publier'}</button>
    <span class="text-xs {f.published ? 'text-emerald-600' : 'text-slate-500'}">{f.published ? 'Publiée' : 'Brouillon'}</span>
    {#if !isNew}<button class="ml-auto text-sm text-red-600" on:click={remove}><i class="fa-solid fa-trash mr-1"></i>Supprimer</button>{/if}
    {#if msg}<span class="text-sm text-emerald-600">{msg}</span>{/if}
    {#if err}<span class="text-sm text-red-600">{err}</span>{/if}
  </div>
</div>
