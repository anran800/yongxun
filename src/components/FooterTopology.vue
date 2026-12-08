<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'

// Staggered rows form a low, sweeping mesh. Signals follow the same node coordinates.
const rows = [
  [[-40, 8], [85, 36], [180, 18], [286, 45], [400, 19], [507, -12], [590, 14], [682, -5], [775, 22], [890, 8], [1040, 26]],
  [[-10, 53], [112, 65], [224, 40], [315, 73], [426, 52], [530, 27], [613, 43], [697, 29], [806, 55], [910, 34], [1030, 70]],
  [[-45, 109], [63, 103], [170, 81], [280, 121], [368, 102], [482, 69], [570, 87], [663, 65], [751, 81], [862, 96], [1030, 103]],
  [[-5, 151], [100, 144], [216, 126], [325, 155], [440, 129], [535, 107], [625, 131], [720, 105], [822, 125], [930, 153], [1040, 133]],
]
const crossLinks = []
for (let row = 1; row < rows.length; row++) {
  rows[row].forEach((point, column) => {
    crossLinks.push([point, rows[row - 1][column]])
    if (column > 0 && (row + column) % 4 !== 0) {
      crossLinks.push([point, rows[row - 1][column - 1]])
    }
  })
}
const signals = [
  { points: rows[1].slice(2, 8), duration: '9s', delay: '-5s' },
  { points: [rows[3][4], rows[2][4], rows[2][5], rows[1][5], rows[1][6]], duration: '7s', delay: '-2s' },
  { points: rows[2].slice(6).reverse(), duration: '8s', delay: '-3s' },
]

const surface = ref(null)
const inView = ref(false)
let observer
onMounted(() => {
  observer = new IntersectionObserver(([entry]) => { inView.value = entry.isIntersecting })
  observer.observe(surface.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <svg ref="surface" class="topology" :class="{ visible: inView }" viewBox="0 0 1000 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <g class="mesh">
      <polyline v-for="(row, i) in rows" :key="i" :points="row.join(' ')"/>
      <polyline v-for="(link, i) in crossLinks" :key="'edge-' + i" :points="link.join(' ')"/>
    </g>
    <g fill="#91d7ed">
      <template v-for="(row, i) in rows" :key="i">
        <circle v-for="([x, y], j) in row" :key="j" :cx="x" :cy="y" :r="(i + j) % 3 === 0 ? 2 : 1.4"/>
      </template>
    </g>
    <g class="signals">
      <polyline v-for="signal in signals" :key="signal.duration" :points="signal.points.join(' ')" pathLength="100" :style="{ animationDuration: signal.duration, animationDelay: signal.delay }"/>
    </g>
  </svg>
</template>

<style scoped>
.topology {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: .86;
  mask-image: linear-gradient(115deg, #0003, #000d 45%, #000 80%, #0008);
}
.mesh { fill: none; stroke: #65b4d7; stroke-opacity: .40; stroke-width: .8; }
.mesh polyline { vector-effect: non-scaling-stroke; }
.signals { fill: none; stroke: #ffad59; stroke-width: 2.6; stroke-linecap: round; }
.signals polyline {
  stroke-dasharray: .6 101;
  filter: drop-shadow(0 0 3px #ff9a34);
  animation: travel linear infinite;
  animation-play-state: paused;
}
.visible .signals polyline { animation-play-state: running; }
@keyframes travel { to { stroke-dashoffset: -101.6; } }
@media (prefers-reduced-motion: reduce) {
  .signals polyline { animation: none; stroke-dashoffset: -45; }
}
</style>
