<script>
  import { profile } from '../data/profile.js'
  import { reveal } from '../actions/reveal.js'
  import Icon from './Icon.svelte'
</script>

<section id="about" class="section about">
  <div class="container grid">
    <div class="left" use:reveal>
      <span class="eyebrow">About me</span>
      <h2 class="section-title">
        From production floors<br />
        to <span class="grad-text-light">purchase orders.</span>
      </h2>
      {#each profile.aboutParagraphs as paragraph}
        <p class="lead">{paragraph}</p>
      {/each}
      <div class="chips">
        <span>Documentation</span>
        <span>Coordination</span>
        <span>Cross-team coordination</span>
      </div>
    </div>

    <div class="right" use:reveal={{ delay: 120 }}>
      <div class="facts-card">
        <div class="card-title">
          <span class="title-icon"><Icon name="sparkles" size={18} /></span>
          <h3>At a glance</h3>
        </div>

        {#each profile.facts as fact}
          <div class="fact">
            <span class="fact-icon"><Icon name={fact.icon} size={19} /></span>
            <div>
              <small>{fact.label}</small>
              <strong>{fact.value}</strong>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .about {
    background: var(--paper);
  }

  .grid {
    display: grid;
    grid-template-columns: 1.12fr 0.88fr;
    gap: clamp(2.5rem, 6vw, 5rem);
    align-items: center;
  }

  h2 {
    margin: 1.2rem 0 1.6rem;
  }

  .lead + .lead {
    margin-top: 1rem;
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-top: 2rem;
  }

  .chips span {
    padding: 0.5rem 0.9rem;
    border-radius: 999px;
    background: var(--grad-soft);
    border: 1px solid rgba(124, 92, 252, 0.16);
    color: #5b46c9;
    font-size: 0.8rem;
    font-weight: 600;
  }

  .facts-card {
    padding: 2rem;
    border-radius: var(--radius);
    background: var(--card);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
  }

  .card-title {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1.5rem;
  }

  .card-title h3 {
    font-size: 1.25rem;
  }

  .title-icon {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: var(--grad);
    color: #fff;
  }

  .fact {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 1rem 0;
    border-top: 1px solid var(--line);
  }

  .fact-icon {
    display: grid;
    place-items: center;
    flex: 0 0 40px;
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: var(--grad-soft);
    color: var(--violet);
  }

  .fact small {
    display: block;
    font-size: 0.73rem;
    color: var(--muted);
    margin-bottom: 0.15rem;
  }

  .fact strong {
    font-size: 0.93rem;
    font-weight: 600;
  }

  @media (max-width: 900px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
