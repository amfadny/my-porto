<script>
  import { profile } from '../data/profile.js'
  import { reveal } from '../actions/reveal.js'
  import Icon from './Icon.svelte'

  let expanded = $state([])

  function toggle(company) {
    expanded = expanded.includes(company)
      ? expanded.filter((item) => item !== company)
      : [...expanded, company]
  }
</script>

<section id="experience" class="section experience">
  <div class="container">
    <div class="head" use:reveal>
      <span class="eyebrow">Experience</span>
      <h2 class="section-title">What I've handled</h2>
      <p class="lead">
        Four roles across production, export, operations and procurement — from planning and
        documentation to supplier negotiation and goods receipt.
      </p>
    </div>

    <div class="timeline">
      {#each profile.experience as job, i}
        <article class:current={i === 0} class="job" use:reveal={{ delay: i * 80 }}>
          <div class="rail" aria-hidden="true"><span class="dot"></span></div>

          <div class="card">
            <div class="top">
              <div class="heading">
                {#if i === 0}<span class="badge">Latest</span>{/if}
                <h3>{job.role}</h3>
                <p class="company">{job.company}</p>
              </div>
              <div class="meta">
                <span><Icon name="calendar" size={15} /> {job.period}</span>
                <span><Icon name="map-pin" size={15} /> {job.location}</span>
              </div>
            </div>

            <div class="tags">
              {#each job.tags as tag}
                <span>{tag}</span>
              {/each}
            </div>

            <ul class="bullets">
              {#each i === 0 || expanded.includes(job.company) ? job.bullets : job.bullets.slice(0, 3) as bullet}
                <li><Icon name="check" size={15} /><span>{bullet}</span></li>
              {/each}
            </ul>
            {#if i !== 0 && job.bullets.length > 3}
              <button class="toggle-more" onclick={() => toggle(job.company)}>
                {expanded.includes(job.company)
                  ? 'Show less'
                  : `Show all ${job.bullets.length} bullets`}
              </button>
            {/if}
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .experience {
    background: linear-gradient(180deg, var(--paper) 0%, var(--paper-alt) 100%);
  }

  h2 {
    margin: 1.2rem 0 1rem;
  }

  .lead {
    max-width: 42rem;
  }

  .timeline {
    position: relative;
    margin-top: 3rem;
  }

  .timeline::before {
    content: '';
    position: absolute;
    left: 11px;
    top: 12px;
    bottom: 12px;
    width: 2px;
    background: linear-gradient(180deg, var(--violet), var(--cyan), rgba(244, 114, 182, 0.5));
    opacity: 0.4;
  }

  .job {
    position: relative;
    display: grid;
    grid-template-columns: 24px 1fr;
    gap: 1.5rem;
    margin-bottom: 1.5rem;
  }

  .rail {
    display: flex;
    justify-content: center;
    padding-top: 2rem;
  }

  .current .rail {
    padding-top: 3.9rem;
  }

  .dot {
    position: relative;
    z-index: 1;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #fff;
    border: 3px solid var(--violet);
    box-shadow: 0 0 0 5px rgba(124, 92, 252, 0.12);
  }

  .current .dot {
    background: var(--grad);
    border-color: #fff;
    box-shadow: 0 0 0 6px rgba(124, 92, 252, 0.2);
  }

  .card {
    padding: 2rem;
    border-radius: var(--radius);
    background: var(--card);
    border: 1px solid var(--line);
    box-shadow: 0 16px 40px -30px rgba(15, 23, 42, 0.4);
  }

  .current .card {
    border: 1px solid transparent;
    background: linear-gradient(#fff, #fff) padding-box, var(--grad) border-box;
    box-shadow: 0 24px 54px -26px rgba(124, 92, 252, 0.45);
  }

  .top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 1rem 2rem;
  }

  .badge {
    display: inline-block;
    margin-bottom: 0.6rem;
    padding: 0.28rem 0.7rem;
    border-radius: 999px;
    background: var(--grad);
    color: #fff;
    font-size: 0.66rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  h3 {
    font-size: clamp(1.15rem, 2.2vw, 1.4rem);
  }

  .company {
    margin-top: 0.35rem;
    color: #5b3fd6;
    font-size: 0.95rem;
    font-weight: 600;
  }

  .meta {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.45rem;
    text-align: right;
  }

  .meta span {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.82rem;
    color: var(--muted);
  }

  .meta :global(svg) {
    color: var(--violet);
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin: 1.5rem 0;
  }

  .tags span {
    padding: 0.35rem 0.75rem;
    border-radius: 8px;
    background: var(--paper);
    border: 1px solid var(--line);
    color: #475569;
    font-size: 0.75rem;
    font-weight: 600;
  }

  .current .tags span {
    background: var(--grad-soft);
    color: #5b46c9;
    border-color: rgba(124, 92, 252, 0.18);
  }

  .bullets {
    display: grid;
    gap: 0.7rem;
  }

  .bullets li {
    display: flex;
    align-items: flex-start;
    gap: 0.7rem;
    font-size: 0.91rem;
    line-height: 1.65;
    color: #334155;
  }

  .bullets :global(svg) {
    flex: 0 0 auto;
    margin-top: 4px;
    color: var(--cyan);
  }

  .toggle-more {
    margin-top: 1rem;
    padding: 0;
    border: 0;
    background: none;
    color: #5b3fd6;
    font-size: 0.8rem;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 4px;
    cursor: pointer;
  }

  .toggle-more:hover {
    color: var(--violet);
  }

  @media (max-width: 700px) {
    .timeline::before {
      left: 8px;
    }

    .job {
      grid-template-columns: 18px 1fr;
      gap: 0.9rem;
    }

    .rail {
      padding-top: 1.4rem;
    }

    .current .rail {
      padding-top: 3.4rem;
    }

    .dot {
      width: 12px;
      height: 12px;
    }

    .card {
      padding: 1.4rem;
    }

    .meta {
      align-items: flex-start;
      text-align: left;
    }
  }
</style>
