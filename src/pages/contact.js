import { renderNav } from '../components/nav.js'

export function renderContact() {
  renderNav('home')
  const page = document.getElementById('page')

  page.innerHTML = `
    <div class="form-card fade-up" style="max-width:680px; margin:40px auto; padding:48px 44px; text-align:center;">
      <p class="eyebrow">Event Information</p>
      <h1 class="section-title" style="font-size:36px; margin-bottom:12px;">Details Available Soon</h1>
      <p style="font-family:'IBM Plex Mono',monospace; font-size:13px; color:var(--paper-dim); line-height:1.7; margin-bottom:36px;">
        Event updates and submission details will be published here.
      </p>

      <button class="btn" id="contact-home-btn">← Back to Home</button>
    </div>
  `

  document.getElementById('contact-home-btn')?.addEventListener('click', () => window.navigate('home'))
}
