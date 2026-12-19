<script>
  import { profile } from '../data/profile.js'
  import { reveal } from '../actions/reveal.js'
  import Icon from './Icon.svelte'

  const education = profile.education
</script>

<section id="education" class="section education">
  <div class="container">
    <div class="head" use:reveal>
      <span class="eyebrow">Education</span>
      <h2 class="section-title">Academic foundation</h2>
    </div>

    <article class="card" use:reveal={{ delay: 100 }}>
      <div class="icon"><Icon name="graduation" size={30} /></div>
      <div class="body">
        <span class="period"><Icon name="calendar" size={14} /> {education.period}</span>
        <h3>{education.school}</h3>
        <p class="degree">{education.degree} · {education.major}</p>
        <p class="location"><Icon name="map-pin" size={14} /> {education.location}</p>
      </div>
    </article>
  </div>
</section>

<style>
  .education {
    background: var(--paper);
  }

  h2 {
    margin-top: 1.2rem;
  }

  .card {
    display: flex;
    align-items: flex-start;
    gap: 1.6rem;
    max-width: 760px;
    margin-top: 2.5rem;
    padding: 2rem;
    border-radius: var(--radius);
    background: var(--grad-soft);
    border: 1px solid rgba(124, 92, 252, 0.18);
    box-shadow: var(--shadow);
  }

  .icon {
    display: grid;
    place-items: center;
    flex: 0 0 64px;
    width: 64px;
    height: 64px;
    border-radius: 18px;
    background: var(--grad);
    color: #fff;
  }

  .period {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    margin-bottom: 0.8rem;
    font-size: 0.8rem;
    font-weight: 600;
    color: #5b3fd6;
  }

  h3 {
    font-size: clamp(1.25rem, 3vw, 1.7rem);
  }

  .degree {
    margin-top: 0.5rem;
    font-size: 1rem;
    font-weight: 500;
    color: #334155;
  }

  .location {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    margin-top: 1rem;
    font-size: 0.82rem;
    color: var(--muted);
  }

  @media (max-width: 560px) {
    .card {
      gap: 1.1rem;
      padding: 1.5rem;
    }

    .icon {
      flex-basis: 48px;
      width: 48px;
      height: 48px;
      border-radius: 14px;
    }
  }
</style>
