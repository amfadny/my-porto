<script>
  import { onMount } from 'svelte'
  import { profile, navItems } from '../data/profile.js'
  import Icon from './Icon.svelte'

  let scrolled = $state(false)
  let open = $state(false)

  onMount(() => {
    const onScroll = () => (scrolled = window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  })
</script>

<header class:scrolled class="site-header">
  <div class="container nav">
    <a href="#home" class="brand" onclick={() => (open = false)} aria-label="Atika Maulida Fandy — back to top">
      {profile.initials}<span>.</span>
    </a>

    <nav class="links" aria-label="Main navigation">
      {#each navItems as item}
        <a href={item.href}>{item.label}</a>
      {/each}
    </nav>

    <a href="#contact" class="cta">
      Let's talk <Icon name="arrow-up-right" size={16} />
    </a>

    <button
      class="toggle"
      onclick={() => (open = !open)}
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
    >
      <Icon name={open ? 'close' : 'menu'} size={22} />
    </button>
  </div>

  {#if open}
    <nav class="mobile" aria-label="Mobile navigation">
      {#each navItems as item}
        <a href={item.href} onclick={() => (open = false)}>{item.label}</a>
      {/each}
      <a href="#contact" class="mobile-cta" onclick={() => (open = false)}>
        Let's talk <Icon name="arrow-up-right" size={16} />
      </a>
    </nav>
  {/if}
</header>

<style>
  .site-header {
    position: fixed;
    inset: 0 0 auto;
    z-index: 50;
    padding: 1rem 0;
    transition: background 0.3s ease, border-color 0.3s ease, padding 0.3s ease;
    border-bottom: 1px solid transparent;
  }

  .site-header.scrolled {
    background: rgba(11, 16, 32, 0.86);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border-bottom-color: rgba(255, 255, 255, 0.09);
    padding: 0.7rem 0;
  }

  .nav {
    display: flex;
    align-items: center;
    gap: 2rem;
  }

  .brand {
    font-family: var(--display);
    font-size: 1.55rem;
    font-weight: 700;
    letter-spacing: -0.05em;
    color: #fff;
    margin-right: auto;
  }

  .brand span {
    background: var(--grad);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .links {
    display: flex;
    align-items: center;
    gap: 2rem;
  }

  .links a {
    position: relative;
    font-size: 0.88rem;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.72);
    transition: color 0.2s ease;
  }

  .links a::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: -6px;
    width: 0;
    height: 2px;
    border-radius: 2px;
    background: var(--grad);
    transition: width 0.25s ease;
  }

  .links a:hover {
    color: #fff;
  }

  .links a:hover::after {
    width: 100%;
  }

  .cta {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.62rem 1.1rem;
    border-radius: 999px;
    background: var(--grad);
    color: #fff;
    font-size: 0.84rem;
    font-weight: 600;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }

  .cta:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px -10px rgba(124, 92, 252, 0.9);
  }

  .toggle {
    display: none;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    background: rgba(255, 255, 255, 0.07);
    color: #fff;
    cursor: pointer;
  }

  .mobile {
    display: none;
    flex-direction: column;
    gap: 0.35rem;
    margin: 0.7rem 1.25rem 0;
    padding: 1rem;
    border-radius: 20px;
    background: rgba(11, 16, 32, 0.97);
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: var(--shadow);
  }

  .mobile a {
    padding: 0.75rem 0.9rem;
    border-radius: 12px;
    color: rgba(255, 255, 255, 0.85);
    font-size: 0.95rem;
    font-weight: 500;
  }

  .mobile a:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
  }

  .mobile-cta {
    justify-content: center;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.4rem;
    background: var(--grad);
    color: #fff !important;
    font-weight: 600 !important;
  }

  @media (max-width: 880px) {
    .links,
    .cta {
      display: none;
    }

    .toggle {
      display: inline-flex;
    }

    .mobile {
      display: flex;
    }
  }
</style>
