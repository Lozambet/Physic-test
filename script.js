const speed_range = document.getElementById('speed-range')
const angle_range = document.getElementById('angle-range')

const speed_count = document.getElementById('speed-count')
const angle_count = document.getElementById('angle-count')

const roots =  getComputedStyle(document.documentElement)
const html =  document.documentElement

const segment = document.getElementById('segment')
const arrow = document.getElementById('arrow')
const scale_k=1.8

arrow.setAttribute('stroke', roots.getPropertyValue('--fg-color'))

function disegna_freccia(){
    const x = Number(speed_range.value) * Math.cos(angle_range.value/180*Math.PI)
    const y = Number(speed_range.value) * Math.sin(angle_range.value/180*Math.PI)
    segment.setAttribute('x2', Number(segment.getAttribute('x1')) + x*scale_k)
    segment.setAttribute('y2', Number(segment.getAttribute('y1')) - y*scale_k)
}

disegna_freccia()

speed_range.addEventListener('input',()=>{
    speed_count.textContent=speed_range.value
    disegna_freccia()
})

angle_range.addEventListener('input',()=>{
    angle_count.textContent=angle_range.value
    disegna_freccia()
})

attributes:true,
new MutationObserver((ch)=>{
    console.log('wallah')
}).observe(html, {
    attributeFilter:['theme']
})