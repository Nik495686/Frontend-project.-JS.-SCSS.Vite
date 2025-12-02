import './styles/main.scss'

// BURGER MENU
const burger = document.getElementById('burger')
const nav = document.getElementById('nav')

if (burger && nav) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('header__burger--active')
    nav.classList.toggle('header__nav--open')
  })
}

// THEME TOGGLE
const themeToggle = document.getElementById('themeToggle')
const html = document.documentElement

if (themeToggle && html) {
  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme') || 'light'
    const next = current === 'light' ? 'dark' : 'light'
    html.setAttribute('data-theme', next)
  })
}