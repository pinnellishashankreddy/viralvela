import './style.css'
import { renderHome } from './pages/home.js'

document.getElementById('app').innerHTML = `
  <nav id="nav" class="site-nav" aria-label="Primary navigation">
    <a class="site-name" href="#top" aria-label="Back to the top">YOUR NAME</a>
    <button class="menu-button" type="button" aria-label="Open navigation" aria-expanded="false">Menu</button>
    <div class="nav-links"><a href="#about">About</a><a href="#work">Work</a><a href="#notes">Notes</a></div>
  </nav>
  <main id="page"></main>
`
renderHome()
const menuButton = document.querySelector('.menu-button')
const nav = document.querySelector('.site-nav')
menuButton?.addEventListener('click', () => { const open = nav.classList.toggle('is-open'); menuButton.setAttribute('aria-expanded', String(open)) })
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('is-open'); menuButton?.setAttribute('aria-expanded', 'false') }))
