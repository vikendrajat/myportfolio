import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Default State (Uncolored White Sketch Doors)
const leftSketchSrc = 'C:/Users/HP/.gemini/antigravity-ide/brain/cae48ec1-df8d-42ae-9292-362d34a9f5bf/media__1785941947187.png'
const rightSketchSrc = 'C:/Users/HP/.gemini/antigravity-ide/brain/cae48ec1-df8d-42ae-9292-362d34a9f5bf/media__1785936750533.png'

// Hover State (Full-Color Wooden Doors)
const leftPaintedSrc = 'C:/Users/HP/.gemini/antigravity-ide/brain/cae48ec1-df8d-42ae-9292-362d34a9f5bf/media__1785939285835.jpg'
const rightPaintedSrc = 'C:/Users/HP/.gemini/antigravity-ide/brain/cae48ec1-df8d-42ae-9292-362d34a9f5bf/media__1785931265351.jpg'

// Dest paths (.png and .webp to cover all format references)
const leftSketchDest = path.resolve(__dirname, 'public/textures/doors/door_left_sketch.png')
const leftSketchWebpDest = path.resolve(__dirname, 'public/textures/doors/door_left_sketch.webp')
const rightSketchDest = path.resolve(__dirname, 'public/textures/doors/door_right_sketch.png')
const rightSketchWebpDest = path.resolve(__dirname, 'public/textures/doors/door_right_sketch.webp')

const leftPaintedDest = path.resolve(__dirname, 'public/textures/doors/door_left_painted.webp')
const rightPaintedDest = path.resolve(__dirname, 'public/textures/doors/door_right_painted.webp')

try {
  if (fs.existsSync(leftSketchSrc)) {
    fs.copyFileSync(leftSketchSrc, leftSketchDest)
    fs.copyFileSync(leftSketchSrc, leftSketchWebpDest)
  }
  if (fs.existsSync(rightSketchSrc)) {
    fs.copyFileSync(rightSketchSrc, rightSketchDest)
    fs.copyFileSync(rightSketchSrc, rightSketchWebpDest)
  }
  if (fs.existsSync(leftPaintedSrc)) fs.copyFileSync(leftPaintedSrc, leftPaintedDest)
  if (fs.existsSync(rightPaintedSrc)) fs.copyFileSync(rightPaintedSrc, rightPaintedDest)
  console.log('Successfully synced all .png and .webp sketch & painted door textures!')
} catch (e) {
  console.error('Error syncing door textures:', e)
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
