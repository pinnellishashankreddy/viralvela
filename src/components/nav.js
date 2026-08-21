// Navigation — Admin is hidden from nav, accessible via footer
export function renderNav(currentPage) {
  const nav = document.getElementById('nav')
  nav.innerHTML = `
    <button
      class="nav-menu-toggle"
      id="nav-menu-toggle"
      type="button"
      aria-label="Toggle navigation menu"
      aria-expanded="false"
      aria-controls="nav-links"
    >
      <span></span>
      <span></span>
      <span></span>
    </button>
    <nav class="nav-links" id="nav-links" role="navigation" aria-label="Main navigation">
      <button class="nav-link ${currentPage === 'home' ? 'active' : ''}" data-page="home" id="nav-btn-home">Home</button>
      <button class="nav-link ${currentPage === 'finalists' ? 'active' : ''}" data-page="finalists" id="nav-btn-finalists">Finalists</button>
      <button class="nav-cta ${currentPage === 'submit' || currentPage === 'submit-entry' || currentPage === 'team-registration' ? 'nav-cta-active' : ''}" data-page="submit" id="nav-btn-submit" aria-label="Submit Form">
        <span class="cta-dot"></span> SUBMIT FORM
      </button>
    </nav>
  `

  const menuToggle = document.getElementById('nav-menu-toggle')
  const closeMenu = () => {
    nav.classList.remove('nav-open')
    menuToggle?.setAttribute('aria-expanded', 'false')
  }

  menuToggle?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('nav-open')
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false')
  })

  nav.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', () => {
      closeMenu()
      window.navigate(el.dataset.page)
    })
  })
  nav.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu()
  })
}
