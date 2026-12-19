const speed_range = document.getElementById('speed-range')
const angle_range = document.getElementById('angle-range')

const speed_count = document.getElementById('speed-count')
const angle_count = document.getElementById('angle-count')

const launch = document.getElementById('launch_btn')
const circle = document.getElementById('circle')

const roots =  getComputedStyle(document.documentElement)

const main_segment = document.getElementById('main-segment')
const x_segment = document.getElementById('x-segment')
const y_segment = document.getElementById('y-segment')
const arrow = document.getElementById('arrow')
const scale_k= Number(.8)
const gap = Number(15)

let lastT=0

function disegna_freccia(){
    arrow.setAttribute('stroke', roots.getPropertyValue('--fg-color'))
    const x = Number(main_segment.getAttribute('x1')) + (Number(speed_range.value) * Math.cos(angle_range.value/180*Math.PI) * scale_k)
    const y = Number(main_segment.getAttribute('y1')) - (Number(speed_range.value) * Math.sin(angle_range.value/180*Math.PI) * scale_k)
    main_segment.setAttribute('x2', x)
    main_segment.setAttribute('y2', y)
    x_segment.setAttribute('x2', x)
    y_segment.setAttribute('y2', y)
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

new MutationObserver((ch)=>{
    disegna_freccia()
}).observe(html, {
    attributes:true,
    attributeFilter:['theme']
})

let x_pos = Number(circle.getAttribute('cx'))
let y_pos = Number(circle.getAttribute('cy'))
let x_speed=0
let y_speed=0
const y_acc = -50

function lancia(t){
    if (!lastT) lastT=t
    const deltaT= (t-lastT)/1000
    lastT=t
    y_speed-=deltaT*y_acc
    x_pos+=Number(x_speed)*deltaT
    y_pos+=Number(y_speed)*deltaT
    circle.setAttribute('cx', x_pos)
    circle.setAttribute('cy', y_pos)
    requestAnimationFrame(lancia)
}

launch.addEventListener('click',()=>{
    lastT=0
    x_speed=Number(speed_range.value)*Math.cos(angle_range.value*Math.PI/180)
    y_speed=-Number(speed_range.value)*Math.sin(angle_range.value*Math.PI/180)
    requestAnimationFrame(lancia)
})