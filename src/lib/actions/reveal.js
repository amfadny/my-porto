/**
 * Svelte action: elemen muncul (fade + slide up) saat masuk ke viewport.
 * Class 'reveal' ditambahkan dari JS, jadi konten tetap terlihat jika JS gagal.
 */
export function reveal(node, options = {}) {
  const { threshold = 0.12, delay = 0, once = true } = options

  if (typeof IntersectionObserver === 'undefined') return {}

  node.classList.add('reveal')
  if (delay) node.style.transitionDelay = `${delay}ms`

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          if (once) observer.unobserve(entry.target)
        } else if (!once) {
          entry.target.classList.remove('is-visible')
        }
      }
    },
    { threshold, rootMargin: '0px 0px -40px 0px' }
  )

  observer.observe(node)

  return {
    destroy() {
      observer.disconnect()
      node.classList.remove('reveal', 'is-visible')
      node.style.transitionDelay = ''
    },
  }
}
