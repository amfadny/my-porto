<script>
  import { profile } from '../data/profile.js'
  import { reveal } from '../actions/reveal.js'
  import Icon from './Icon.svelte'

  const channels = [
    { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: 'phone', label: 'Phone', value: profile.phone, href: profile.phoneHref },
    {
      icon: 'linkedin',
      label: 'LinkedIn',
      value: profile.linkedinLabel,
      href: profile.linkedin,
      external: true,
    },
  ]
</script>

<section id="contact" class="section contact">
  <div class="glow glow-a" aria-hidden="true"></div>
  <div class="glow glow-b" aria-hidden="true"></div>

  <div class="container">
    <div class="head" use:reveal>
      <span class="eyebrow on-dark">Contact</span>
      <h2 class="section-title">
        Have a procurement or operations role? <span class="grad-text">Let's talk.</span>
      </h2>
      <p class="lead">
        If you're hiring for procurement, supply-chain or operations, I'd like to hear about it.
        Work samples and references are available on request — the fastest route is below.
      </p>
    </div>

    <div class="cards">
      {#each channels as channel, i}
        <a
          class="contact-card"
          href={channel.href}
          target={channel.external ? '_blank' : undefined}
          rel={channel.external ? 'noopener noreferrer' : undefined}
          use:reveal={{ delay: i * 90 }}
        >
          <span class="icon"><Icon name={channel.icon} size={22} /></span>
          <small>{channel.label}</small>
          <strong>{channel.value}</strong>
          <span class="arrow"><Icon name="arrow-up-right" size={18} /></span>
        </a>
      {/each}
    </div>
  </div>
</section>

<style>
  .contact {
    position: relative;
    overflow: hidden;
    background: radial-gradient(circle at 15% 15%, rgba(124, 92, 252, 0.22), transparent 42%),
      var(--ink-soft);
    color: #fff;
  }

  .glow {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px);
    pointer-events: none;
  }

  .glow-a {
    width: 360px;
    height: 360px;
    right: -80px;
    top: -120px;
    background: rgba(34, 211, 238, 0.2);
  }

  .glow-b {
    width: 300px;
    height: 300px;
    left: -100px;
    bottom: -120px;
    background: rgba(244, 114, 182, 0.16);
  }

  .container {
    position: relative;
  }

  h2 {
    margin: 1.2rem 0 1rem;
  }

  .lead {
    max-width: 38rem;
    color: rgba(226, 232, 240, 0.72);
  }

  .cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.2rem;
    margin-top: 3rem;
  }

  .contact-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.45rem;
    min-width: 0;
    padding: 1.8rem;
    border-radius: var(--radius);
    background: rgba(255, 255, 255, 0.055);
    border: 1px solid rgba(255, 255, 255, 0.13);
    backdrop-filter: blur(12px);
    transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
  }

  .contact-card:hover {
    transform: translateY(-6px);
    border-color: rgba(124, 92, 252, 0.6);
    background: rgba(255, 255, 255, 0.09);
  }

  .icon {
    display: grid;
    place-items: center;
    width: 46px;
    height: 46px;
    border-radius: 14px;
    background: var(--grad);
    color: #fff;
    margin-bottom: 0.8rem;
  }

  small {
    font-size: 0.74rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgba(226, 232, 240, 0.72);
  }

  strong {
    font-size: clamp(0.85rem, 1.6vw, 1rem);
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .arrow {
    position: absolute;
    top: 1.8rem;
    right: 1.8rem;
    color: rgba(255, 255, 255, 0.5);
    transition: transform 0.25s ease, color 0.25s ease;
  }

  .contact-card:hover .arrow {
    transform: translate(3px, -3px);
    color: var(--cyan);
  }

  @media (max-width: 800px) {
    .cards {
      grid-template-columns: 1fr;
    }
  }
</style>
