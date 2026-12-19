<script>
  import { profile } from '../data/profile.js'
  import Icon from './Icon.svelte'
</script>

<footer class="footer">
  <div class="container row">
    <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    <p class="built">Procurement · Operations · Jakarta</p>
    <a href="#home" class="top">Back to top <Icon name="arrow-up" size={16} /></a>
  </div>
</footer>

<style>
  .footer {
    background: #070b16;
    color: rgba(226, 232, 240, 0.6);
    padding: 1.8rem 0;
    font-size: 0.8rem;
  }

  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem 2rem;
    flex-wrap: wrap;
  }

  .built {
    color: rgba(226, 232, 240, 0.66);
  }

  .top {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.82);
    transition: color 0.2s ease;
  }

  .top:hover {
    color: var(--cyan);
  }
</style>
