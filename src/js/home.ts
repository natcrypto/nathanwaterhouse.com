// Accordion — one open at a time
document.addEventListener('click', (e) => {
  const header = (e.target as Element).closest('.accordion-header')
  if (!header) return

  const section = header.closest('.accordion-section')!
  const isExpanding = !section.classList.contains('expanded')

  // Close all
  document.querySelectorAll('.accordion-section.expanded').forEach((s) => {
    s.classList.remove('expanded')
    s.querySelector('.accordion-header')?.setAttribute('aria-expanded', 'false')
  })

  // Open clicked (if it wasn't already open)
  if (isExpanding) {
    section.classList.add('expanded')
    header.setAttribute('aria-expanded', 'true')
  }
})

// Footer year
const yearEl = document.getElementById('year')
if (yearEl) yearEl.textContent = String(new Date().getFullYear())
