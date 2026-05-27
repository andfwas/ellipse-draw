let isDrawing = false
let R = 255 
let G = 255
let B = 255

function setup() {
  createCanvas(window.innerWidth, window.innerHeight)
  background(50)
}

function draw() {
  if (isDrawing) {
    ellipse(mouseX, mouseY, 60, 60)
    stroke(R, G, B)
    fill(R, G, B)
    requestAnimationFrame(draw)
  }
}

window.addEventListener('resize', () => {
  doCanvas()  
})

function doCanvas() {
}

window.addEventListener('mousedown', () => {
  isDrawing = true
})

window.addEventListener('mouseup', () => {
  isDrawing = false
})

function clearScreen() {
  clear()
  background(50)
}

function updateColor(r, g, b) {
  R = r
  G = g
  B = b
}