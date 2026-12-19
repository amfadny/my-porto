<script>
  import { profile } from '../data/profile.js'
  import { reveal } from '../actions/reveal.js'
  import Icon from './Icon.svelte'

  let showAll = $state(false)
  const visibleDeliverables = $derived(
    showAll ? profile.deliverables : profile.deliverables.slice(0, 6)
  )
</script>

<section id="skills" class="section skills">
  <div class="glow" aria-hidden="true"></div>

  <div class="container">
    <div class="head" use:reveal>
      <span class="eyebrow on-dark">Skills</span>
      <h2 class="section-title">Tools & documents I work with</h2>
      <p class="lead">
        Procurement know-how and software fluency, plus the actual documents that move through my
        hands every week.
      </p>
    </div>

    <div class="grid">
      <div class="core card" use:reveal>
        <div class="card-head">
          <span class="head-icon"><Icon name="layers" size={20} /></span>
          <h3>Core competencies</h3>
        </div>
        <div class="chips">
          {#each profile.competencies as item, i}
            <span use:reveal={{ delay: i * 45 }}>{item}</span>
          {/each}
        </div>
        <div class="deliverables">
          <h4>Deliverables I produce</h4>
          <div class="chips small">
            {#each visibleDeliverables as item, i}
              <span use:reveal={{ delay: i * 30 }}>{item}</span>
            {/each}
          </div>
          {#if profile.deliverables.length > 6}
            <button class="toggle-more" onclick={() => (showAll = !showAll)}>
              {showAll ? 'Show less' : `Show all ${profile.deliverables.length}`}
            </button>
          {/if}
        </div>
      </div>

      <div class="tools">
        {#each profile.tools as group, i}
          <div class="tool-card" use:reveal={{ delay: i * 100 }}>
            <div class="tool-head">
              <h4>{group.level}</h4>
              {#if group.note}<small>{group.note}</small>{/if}
            </div>
            <div class="items">
              {#each group.items as item}
                <span>{item}</span>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .skills {
    position: relative;
    overflow: hidden;
    background: radial-gradient(circle at 82% 12%, rgba(124, 92, 252, 0.24), transparent 46%), var(--ink);
    color: #fff;
  }

  .glow {
    position: absolute;
    width: 340px;
    height: 340px;
    left: -140px;
    bottom: -180px;
    border-radius: 50%;
    background: rgba(34, 211, 238, 0.18);
    filter: blur(80px);
    pointer-events: none;
  }

  .container {
    position: relative;
  }

  h2 {
    margin: 1.2rem 0 1rem;
  }

  .lead {
    max-width: 42rem;
    color: rgba(226, 232, 240, 0.7);
  }

  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.4rem;
    margin-top: 3rem;
  }

  .card,
  .tool-card {
    padding: 1.9rem;
    border-radius: var(--radius);
    background: rgba(255, 255, 255, 0.055);
    border: 1px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  /* Samakan tinggi bawah kedua kolom. */
  .core.card {
    height: 100%;
  }

  .card-head {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
  }

  .head-icon {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: var(--grad);
    color: #fff;
  }

  .card-head h3 {
    font-size: 1.2rem;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .chips span {
    padding: 0.55rem 0.9rem;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.07);
    border: 1px solid rgba(255, 255, 255, 0.14);
    font-size: 0.82rem;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.9);
    transition: transform 0.2s ease, border-color 0.2s ease;
  }

  .chips span:hover {
    transform: translateY(-2px);
    border-color: var(--cyan);
  }

  .deliverables {
    margin-top: 1.8rem;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
  }

  .deliverables h4 {
    margin-bottom: 1rem;
    font-size: 0.95rem;
    color: rgba(255, 255, 255, 0.92);
  }

  .chips.small span {
    padding: 0.4rem 0.7rem;
    font-size: 0.75rem;
  }

  .toggle-more {
    margin-top: 1rem;
    padding: 0;
    border: 0;
    background: none;
    color: #a5b4fc;
    font-size: 0.78rem;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 4px;
    cursor: pointer;
  }

  .toggle-more:hover {
    color: var(--cyan);
  }

  .tools {
    display: grid;
    gap: 1.4rem;
    align-content: start;
  }

  .tool-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .tool-head h4 {
    font-size: 1.05rem;
  }

  .tool-head small {
    font-size: 0.72rem;
    color: rgba(226, 232, 240, 0.72);
  }

  .items {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .items span {
    padding: 0.4rem 0.75rem;
    border-radius: 9px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 0.78rem;
    color: rgba(255, 255, 255, 0.82);
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
