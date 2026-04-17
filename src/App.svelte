<script>
  const metrics = [
    { value: '128', label: 'Edge turbines planned across the first AI wind farm grid' },
    { value: '24/7', label: 'Inference routed through always-on renewable compute' },
    { value: '3', label: 'AI center typologies: training, serving, and field operations' },
  ]

  const pillars = [
    {
      title: 'AI Wind Farm',
      body: 'Distributed compute clusters draw power from wind-first generation, battery smoothing, and low-latency edge routing.',
    },
    {
      title: 'AI Centers',
      body: 'Each center is designed as a visible civic landmark: part infrastructure, part operations room, part product showcase.',
    },
    {
      title: 'Rebrand System',
      body: 'The old brewery energy becomes a new industrial identity: bold red, rotating iconography, oversized type, and declarative copy.',
    },
  ]
</script>

<svelte:head>
  <title>FinkelAI | AI Wind Farm AI Centers</title>
  <meta
    name="description"
    content="FinkelAI is rebranding into AI wind farm AI centers with a bold industrial landing page inspired by the current Finkel & Garf brand."
  />
</svelte:head>

<main class="page-shell">
  <section class="hero">
    <header class="topbar">
      <a class="brand" href="#top" aria-label="FinkelAI home">
        <span class="brand-mark">FG</span>
        <span class="brand-copy">
          <strong>FinkelAI</strong>
          <span>Formerly Finkel &amp; Garf</span>
        </span>
      </a>

      <nav class="topnav" aria-label="Primary">
        <a href="#rebrand">Rebrand</a>
        <a href="#platform">Platform</a>
        <a href="#launch">Launch</a>
      </nav>
    </header>

    <div class="hero-copy" id="top">
      <p class="eyebrow">Boulder-born identity, rebuilt for infrastructure scale</p>

      <div class="marquee" aria-hidden="true">
        <div class="marquee-track">
          <span>FinkelAI</span>
          <span>AI Wind Farm</span>
          <span>AI Centers</span>
          <span>FinkelAI</span>
          <span>AI Wind Farm</span>
          <span>AI Centers</span>
        </div>
      </div>

      <div class="hero-grid">
        <section class="statement" id="rebrand">
          <p class="kicker">We&rsquo;re rebranding.</p>
          <h1>Finkel &amp; Garf becomes FinkelAI.</h1>
          <p class="lede">
            We&rsquo;re rebranding to AI wind farm AI centers: a new operating model for
            renewable-powered compute, field deployment, and visible industrial AI.
          </p>

          <div class="cta-row">
            <a href="#platform" class="button primary">See The Platform</a>
            <a href="#launch" class="button secondary">View Launch Sequence</a>
          </div>
        </section>

        <section class="hero-art" aria-label="Animated windmill graphic">
          <div class="windmill-frame">
            <div class="orbit orbit-a"></div>
            <div class="orbit orbit-b"></div>

            <svg class="windmill" viewBox="0 0 400 400" role="img" aria-labelledby="windmillTitle">
              <title id="windmillTitle">Rotating windmill symbol for FinkelAI</title>

              <circle cx="200" cy="200" r="168" class="ring outer" />
              <circle cx="200" cy="200" r="124" class="ring inner" />

              <g class="blades">
                <path d="M205 48 237 165 200 184 163 165Z" />
                <path d="M352 205 235 237 216 200 235 163Z" />
                <path d="M195 352 163 235 200 216 237 235Z" />
                <path d="M48 195 165 163 184 200 165 237Z" />
              </g>

              <circle cx="200" cy="200" r="35" class="hub" />
              <path class="mast" d="M188 225h24l20 110h-64z" />
              <path class="base" d="M152 350h96l18 28H134z" />
            </svg>
          </div>

          <p class="art-caption">Wind-powered compute iconography replacing the brewery crest.</p>
        </section>
      </div>
    </div>
  </section>

  <section class="metrics">
    {#each metrics as metric}
      <article class="metric-card">
        <p class="metric-value">{metric.value}</p>
        <p class="metric-label">{metric.label}</p>
      </article>
    {/each}
  </section>

  <section class="platform" id="platform">
    <div class="section-heading">
      <p class="eyebrow dark">Platform Direction</p>
      <h2>Industrial AI infrastructure with the old house style intact.</h2>
    </div>

    <div class="pillar-grid">
      {#each pillars as pillar, index}
        <article class="pillar">
          <p class="pillar-index">{String(index + 1).padStart(2, '0')}</p>
          <h3>{pillar.title}</h3>
          <p>{pillar.body}</p>
        </article>
      {/each}
    </div>
  </section>

  <section class="launch-strip" id="launch">
    <div class="launch-copy">
      <p class="eyebrow">Launch Sequence</p>
      <h2>From tap room legend to AI wind farm network.</h2>
      <p>
        The first public rollout centers on a flagship homepage, a visible windmill motif,
        and copy that frames FinkelAI as the front door for AI centers built around wind,
        storage, and compute orchestration.
      </p>
    </div>

    <ol class="timeline">
      <li>Brand shift announced</li>
      <li>AI wind farm narrative launched</li>
      <li>AI centers roadmap published</li>
    </ol>
  </section>
</main>
