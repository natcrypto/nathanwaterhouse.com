// Expand / collapse cards — one open at a time per grid
document.addEventListener('click', (e) => {
  const target = e.target as Element

  // Close button
  const closeBtn = target.closest('.close-btn')
  if (closeBtn) {
    const item = closeBtn.closest('.portfolio-item')!
    item.classList.remove('expanded')
    closeBtn.classList.remove('visible')
    // Unload iframe
    item.querySelectorAll('.expanded-content iframe[src]').forEach((iframe) => {
      ;(iframe as HTMLIFrameElement).removeAttribute('src')
    })
    return
  }

  // Expand on card click
  const item = target.closest('.portfolio-item.expandable')
  if (!item || item.classList.contains('expanded')) return

  // Close siblings in the same grid
  const grid = item.closest('.portfolio-grid')!
  grid.querySelectorAll('.portfolio-item.expanded').forEach((sibling) => {
    sibling.classList.remove('expanded')
    sibling.querySelector('.close-btn')?.classList.remove('visible')
    sibling.querySelectorAll('.expanded-content iframe[src]').forEach((iframe) => {
      ;(iframe as HTMLIFrameElement).removeAttribute('src')
    })
  })

  // Expand this card
  item.classList.add('expanded')
  item.querySelector('.close-btn')?.classList.add('visible')

  // Lazy-load iframes (data-src → src)
  item.querySelectorAll('.expanded-content iframe[data-src]').forEach((iframe) => {
    const el = iframe as HTMLIFrameElement
    if (!el.src) el.src = el.dataset.src!
  })
})

// Lightbox
let lightboxOverlay: HTMLDivElement | null = null

function openLightbox(src: string) {
  if (!lightboxOverlay) {
    lightboxOverlay = document.createElement('div')
    lightboxOverlay.className = 'lightbox'
    lightboxOverlay.innerHTML = `
      <button class="lightbox-close" aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      <img src="" alt="Enlarged view" />
    `
    lightboxOverlay.addEventListener('click', () => closeLightbox())
    document.body.appendChild(lightboxOverlay)
  }
  lightboxOverlay.querySelector('img')!.src = src
  lightboxOverlay.style.display = 'flex'
}

function closeLightbox() {
  if (lightboxOverlay) lightboxOverlay.style.display = 'none'
}

document.addEventListener('click', (e) => {
  const thumb = (e.target as Element).closest('[data-lightbox]')
  if (!thumb) return
  e.stopPropagation()
  openLightbox((thumb as HTMLElement).dataset.lightbox!)
})

// Close lightbox on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox()
})

// Medium RSS feed
async function loadMediumPosts() {
  const container = document.getElementById('writing-archive')
  if (!container) return

  try {
    const res = await fetch(
      'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@_natw'
    )
    const data = await res.json()
    if (!data.items?.length) return

    container.innerHTML = data.items
      .map((item: { title: string; pubDate: string; link: string }) => {
        const date = new Date(item.pubDate).toLocaleDateString('en-GB', {
          month: 'short',
          year: 'numeric',
        })
        return `<a href="${item.link}" target="_blank" rel="noopener noreferrer" class="archive-item">
          <span class="title">${item.title}</span>
          <span class="date">${date}</span>
        </a>`
      })
      .join('')
  } catch {
    // Keep fallback link
  }
}

loadMediumPosts()

// Footer year
const yearEl = document.getElementById('year')
if (yearEl) yearEl.textContent = String(new Date().getFullYear())
