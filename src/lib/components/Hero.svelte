<script>
  import { profile } from '../data/profile.js'
  import { reveal } from '../actions/reveal.js'
  import Icon from './Icon.svelte'
</script>

<section id="home" class="hero">
  <div class="orb orb-a" aria-hidden="true"></div>
  <div class="orb orb-b" aria-hidden="true"></div>
  <div class="grid-overlay" aria-hidden="true"></div>

  <div class="container hero-grid">
    <div class="copy" use:reveal>
      <div class="pill">
        <span class="dot"></span>
        <span class="pill-long">{profile.availability}</span>
        <span class="pill-short">{profile.availabilityShort}</span>
      </div>

      <h1>
        Procurement &<br />
        <span class="grad-text">Operations</span><br />
        Professional
      </h1>

      <p class="intro">{profile.summary}</p>

      <div class="actions">
        <a href="#experience" class="btn btn-primary">
          View experience <Icon name="arrow-right" size={18} />
        </a>
        <a href="mailto:{profile.email}" class="btn btn-ghost">
          Email me <Icon name="mail" size={18} />
        </a>
      </div>

      <ul class="quick-contact">
        <li>
          <a href="mailto:{profile.email}">
            <Icon name="mail" size={17} /> <span>{profile.email}</span>
          </a>
        </li>
        <li>
          <a href={profile.phoneHref}>
            <Icon name="phone" size={17} /> <span>{profile.phone}</span>
          </a>
        </li>
        <li>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <Icon name="linkedin" size={17} /> <span>{profile.linkedinLabel}</span>
          </a>
        </li>
        <li>
          <a href={profile.cvPdf} download>
            <Icon name="download" size={17} /> <span>Download CV (PDF)</span>
          </a>
        </li>
      </ul>
    </div>

    <div class="visual" use:reveal={{ delay: 140 }}>
      <div class="visual-card">
        <div class="shine" aria-hidden="true"></div>
        <div class="ring" aria-hidden="true"></div>
        <div class="monogram">{profile.initials}</div>
        <div class="float f1"><span class="spark">✦</span> 7+ Years Experience</div>
        <div class="float f2">Procurement &amp; Operations</div>
        <div class="float f3">ERP · Excel · Opera PMS</div>
      </div>
    </div>
  </div>

  <div class="container stats">
    {#each profile.stats as stat, i}
      <div class="stat" use:reveal={{ delay: i * 90 }}>
        <strong>{stat.value}</strong>
        <span>{stat.label}</span>
      </div>
    {/each}
  </div>
</section>

<style>
  .hero {
    position: relative;
    overflow: hidden;
    background: radial-gradient(circle at 78% 18%, rgba(124, 92, 252, 0.28), transparent 42%),
      radial-gradient(circle at 12% 82%, rgba(34, 211, 238, 0.16), transparent 40%), var(--ink);
    color: #fff;
    padding: 9.5rem 0 3.5rem;
  }

  .orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(70px);
    opacity: 0.5;
    pointer-events: none;
    animation: drift 12s ease-in-out infinite alternate;
  }

  .orb-a {
    width: 380px;
    height: 380px;
    top: -120px;
    right: 8%;
    background: rgba(124, 92, 252, 0.45);
  }

  .orb-b {
    width: 320px;
    height: 320px;
    bottom: -140px;
    left: 4%;
    background: rgba(34, 211, 238, 0.3);
    animation-delay: -6s;
  }

  @keyframes drift {
    from {
      transform: translate3d(0, 0, 0) scale(1);
    }
    to {
      transform: translate3d(24px, -30px, 0) scale(1.12);
    }
  }

  .grid-overlay {
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0.16;
    background-image: linear-gradient(rgba(255, 255, 255, 0.14) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.14) 1px, transparent 1px);
    background-size: 64px 64px;
    mask-image: radial-gradient(circle at 60% 30%, #000, transparent 72%);
    -webkit-mask-image: radial-gradient(circle at 60% 30%, #000, transparent 72%);
  }

  .hero-grid {
    position: relative;
    display: grid;
    grid-template-columns: 1.08fr 0.92fr;
    align-items: center;
    gap: 4rem;
    padding-bottom: 4rem;
  }

  .pill {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.5rem 0.95rem;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(8px);
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: rgba(255, 255, 255, 0.86);
  }

  .pill-short {
    display: none;
  }

  @media (max-width: 360px) {
    .pill-long {
      display: none;
    }

    .pill-short {
      display: inline;
    }
  }

  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #4ade80;
    box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.16);
    animation: pulse 2s ease-in-out infinite;
  }

  @keyframes pulse {
    50% {
      box-shadow: 0 0 0 8px rgba(74, 222, 128, 0);
    }
  }

  h1 {
    margin-top: 1.6rem;
    font-size: clamp(2.7rem, 6.4vw, 5rem);
    font-weight: 700;
    line-height: 1.02;
  }

  .intro {
    max-width: 34rem;
    margin-top: 1.6rem;
    font-size: clamp(0.98rem, 1.5vw, 1.08rem);
    line-height: 1.75;
    color: rgba(226, 232, 240, 0.78);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
    margin-top: 2rem;
  }

  .quick-contact {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem 1.6rem;
    margin-top: 2.4rem;
  }

  .quick-contact a {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.84rem;
    color: rgba(203, 213, 225, 0.8);
    transition: color 0.2s ease;
  }

  .quick-contact :global(svg) {
    color: var(--cyan);
  }

  .quick-contact a:hover {
    color: #fff;
  }

  .visual {
    display: flex;
    justify-content: center;
  }

  .visual-card {
    position: relative;
    width: min(100%, 400px);
    aspect-ratio: 1;
    border-radius: 40px;
    background: linear-gradient(140deg, #7c5cfc, #22d3ee 58%, #f472b6);
    box-shadow: 0 40px 90px -30px rgba(124, 92, 252, 0.65);
    display: grid;
    place-items: center;
    isolation: isolate;
  }

  .shine {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(circle at 30% 22%, rgba(255, 255, 255, 0.45), transparent 45%),
      linear-gradient(160deg, transparent 40%, rgba(11, 16, 32, 0.35));
    mix-blend-mode: overlay;
  }

  .ring {
    position: absolute;
    width: 74%;
    height: 74%;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.4);
    box-shadow: inset 0 0 0 28px rgba(255, 255, 255, 0.06);
    animation: spin 26s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .monogram {
    position: relative;
    font-family: var(--display);
    font-size: clamp(4.5rem, 11vw, 7rem);
    font-weight: 700;
    letter-spacing: -0.08em;
    color: #fff;
    text-shadow: 0 12px 30px rgba(11, 16, 32, 0.35);
  }

  .float {
    position: absolute;
    padding: 0.6rem 0.9rem;
    border-radius: 14px;
    background: rgba(11, 16, 32, 0.66);
    border: 1px solid rgba(255, 255, 255, 0.18);
    backdrop-filter: blur(12px);
    font-size: 0.76rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    color: #fff;
    box-shadow: 0 14px 30px -14px rgba(0, 0, 0, 0.6);
    animation: bob 5s ease-in-out infinite;
  }

  .spark {
    color: var(--pink);
  }

  .f1 {
    top: 12%;
    left: -6%;
  }

  .f2 {
    bottom: 18%;
    left: -12%;
    animation-delay: -1.6s;
  }

  .f3 {
    bottom: 8%;
    right: -8%;
    animation-delay: -3s;
  }

  @keyframes bob {
    50% {
      transform: translateY(-10px);
    }
  }

  .stats {
    position: relative;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 1.3rem 1.4rem;
    border-radius: var(--radius-sm);
    background: rgba(255, 255, 255, 0.055);
    border: 1px solid rgba(255, 255, 255, 0.11);
    backdrop-filter: blur(10px);
  }

  .stat strong {
    font-family: var(--display);
    font-size: 1.7rem;
    line-height: 1;
    background: var(--grad);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .stat span {
    font-size: 0.79rem;
    color: rgba(226, 232, 240, 0.7);
  }

  @media (max-width: 900px) {
    .hero {
      padding-top: 8rem;
    }

    .hero-grid {
      grid-template-columns: 1fr;
      gap: 3rem;
      text-align: left;
    }

    .visual {
      justify-content: flex-start;
    }

    .visual-card {
      width: min(80%, 320px);
    }

    /* Badges tetap di dalam kartu agar tidak terpotong overflow:hidden. */
    .f1 {
      top: 6%;
      left: 2%;
    }

    .f2 {
      bottom: 16%;
      left: 2%;
    }

    .f3 {
      bottom: 6%;
      right: 2%;
    }

    .stats {
      grid-template-columns: repeat(2, 1fr);
    }

    .stat:last-child {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 480px) {
    .visual-card {
      width: min(100%, 270px);
    }

    .float {
      padding: 0.5rem 0.7rem;
      font-size: 0.7rem;
    }

    .f1,
    .f2 {
      left: 0;
    }

    .f3 {
      right: 0;
    }
  }
</style>
