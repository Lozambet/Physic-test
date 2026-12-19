lucide.createIcons()

const button = document.getElementById('theme-switch')
const html = document.documentElement

button.addEventListener('mousedown', ()=>{
    html.setAttribute('theme', html.getAttribute('theme')==='light' ? 'dark':'light')
})

const title = document.querySelector('title')
const titolo = document.getElementById('titolo')

title.textContent=('title', titolo.textContent)