<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowRight, ArrowUpRight, ArrowUp, ChevronLeft, ChevronRight, Menu, X, Check, Printer } from 'lucide-vue-next'
import FooterTopology from './components/FooterTopology.vue'
import ProductVisual from './components/ProductVisual.vue'
import { company, navigation, products, productsIntro, slides, solutions } from './content.js'

const assets = import.meta.env.BASE_URL
const slideIndex = ref(0)
const slide = computed(() => slides[slideIndex.value])
const solutionIndex = ref(0)
const solution = computed(() => solutions[solutionIndex.value])
const activeSection = ref('home')
const menuOpen = ref(false)
const dialog = ref(null)
const detail = ref(null)
let returnFocus
let sections = []

function changeSlide(step) {
  slideIndex.value = (slideIndex.value + step + slides.length) % slides.length
}
function updateSection() {
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    activeSection.value = sections.at(-1).id
    return
  }
  const threshold = window.innerHeight * 0.35
  activeSection.value = [...sections].reverse().find(section => section.getBoundingClientRect().top <= threshold)?.id || 'home'
}
async function openInfo(product = null) {
  returnFocus = document.activeElement
  menuOpen.value = false
  detail.value = product
  await nextTick()
  dialog.value.showModal()
  document.body.classList.add('modal-open')
}
function dismiss() {
  document.body.classList.remove('modal-open')
  detail.value = null
  if (returnFocus?.offsetParent) returnFocus.focus({ preventScroll: true })
}
function heroAction(event) {
  if (slide.value.link === 'product-factory') {
    event.preventDefault()
    openInfo(products[1])
  }
}
function onEscape(event) {
  if (event.key === 'Escape' && menuOpen.value) {
    menuOpen.value = false
    document.querySelector('.menu-toggle')?.focus()
  }
}
function selectSolution(event, index) {
  const keys = { ArrowRight: (index + 1) % solutions.length, ArrowLeft: (index + solutions.length - 1) % solutions.length, Home: 0, End: solutions.length - 1 }
  if (!(event.key in keys)) return
  event.preventDefault()
  solutionIndex.value = keys[event.key]
  document.getElementById('tab-' + solutionIndex.value)?.focus()
}
function printGuide() { window.print() }

onMounted(() => {
  sections = navigation.map(item => document.getElementById(item.id))
  updateSection()
  window.addEventListener('scroll', updateSection, { passive: true })
  window.addEventListener('keydown', onEscape)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateSection)
  window.removeEventListener('keydown', onEscape)
  document.body.classList.remove('modal-open')
})
</script>

<template>
  <a class="skip" href="#products">跳至核心产品</a>
  <header class="header">
    <div class="wrap header-inner">
      <a href="#home" class="brand" @click="menuOpen = false" :aria-label="company.shortName + '首页'">
        <img :src="assets + 'brand/symbol.png'" alt="" width="48" height="48">
        <span><strong>{{ company.shortName }}</strong><small>{{ company.english }}</small></span>
      </a>
      <nav class="desktop-nav" aria-label="主导航">
        <a v-for="item in navigation" :key="item.id" :href="'#' + item.id" :class="{ active: activeSection === item.id }" :aria-current="activeSection === item.id ? 'location' : null">{{ item.label }}</a>
      </nav>
      <button class="guide-button" @click="openInfo()">产品手册 <ArrowUpRight :size="16"/></button>
      <button class="menu-toggle" :aria-label="menuOpen ? '关闭导航' : '打开导航'" aria-controls="mobile-nav" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
        <X v-if="menuOpen"/><Menu v-else/>
      </button>
    </div>
    <nav v-if="menuOpen" id="mobile-nav" class="mobile-nav" aria-label="移动端导航">
      <a v-for="item in navigation" :key="item.id" :href="'#' + item.id" @click="menuOpen = false">{{ item.label }} <ArrowUpRight :size="16"/></a>
    </nav>
  </header>
  <main>
    <section id="home" class="hero" aria-label="业务概览">
      <div :key="slide.image" class="hero-photo" :style="{ backgroundImage: 'url(' + assets + 'images/' + slide.image + ')', backgroundPosition: slide.position }"></div>
      <div class="hero-shade"></div>
      <div class="wrap hero-inner">
        <div class="hero-copy" :key="slideIndex" aria-live="polite">
          <p class="eyebrow light">{{ slide.label }}</p>
          <h1>{{ slide.title[0] }}<br>{{ slide.title[1] }}<i aria-hidden="true">.</i></h1>
          <p class="hero-description">{{ slide.description }}</p>
          <a class="primary-button" :href="'#' + slide.link" @click="heroAction">{{ slide.action }} <ArrowRight :size="18"/></a>
        </div>
        <div class="hero-controls">
          <div class="slide-index">
            <span class="current">{{ String(slideIndex + 1).padStart(2, '0') }}</span>
            <div class="slide-dots">
              <button v-for="(item, i) in slides" :key="item.label" :class="{ selected: slideIndex === i }" :aria-label="'切换到' + item.title.join('')" :aria-pressed="slideIndex === i" @click="slideIndex = i"><span></span></button>
            </div>
            <span>03</span>
          </div>
          <div class="slide-arrows">
            <button aria-label="上一张" @click="changeSlide(-1)"><ChevronLeft :size="17"/></button>
            <button aria-label="下一张" @click="changeSlide(1)"><ChevronRight :size="17"/></button>
          </div>
        </div>
      </div>
    </section>

    <section id="products" class="products section">
      <div class="wrap">
        <div class="section-head">
          <div><p class="eyebrow">PRODUCT PORTFOLIO</p><h2>核心产品矩阵</h2></div>
          <p class="section-intro">{{ productsIntro }}</p>
        </div>
        <div class="product-grid">
          <button v-for="product in products" :key="product.kind" :id="'product-' + product.kind" class="product-card" @click="openInfo(product)">
            <div class="product-picture"><ProductVisual :kind="product.kind"/></div>
            <div class="card-body">
              <p class="card-category">{{ product.category }}</p>
              <div class="card-heading"><h3>{{ product.title }}</h3><ArrowUpRight :size="20"/></div>
              <p class="card-desc">{{ product.description }}</p>
            </div>
          </button>
        </div>
      </div>
    </section>

    <section id="solutions" class="solutions section">
      <div class="wrap">
        <div class="section-head"><div><p class="eyebrow">INDUSTRY SOLUTIONS</p><h2>行业解决方案</h2></div></div>
        <div class="solution-tabs" role="tablist" aria-label="解决方案">
          <button v-for="(item, i) in solutions" :id="'tab-' + i" :key="item.title" role="tab" :aria-selected="solutionIndex === i" aria-controls="solution-panel" :tabindex="solutionIndex === i ? 0 : -1" @click="solutionIndex = i" @keydown="selectSolution($event, i)">{{ item.title }}</button>
        </div>
        <div id="solution-panel" role="tabpanel" :aria-labelledby="'tab-' + solutionIndex" tabindex="0" class="solution-panel">
          <img loading="lazy" :src="assets + 'images/' + solution.image" :alt="solution.title + '应用场景'">
          <div class="solution-copy">
            <p class="overline">{{ solution.english }}</p>
            <h3>{{ solution.headline }}</h3>
            <p>{{ solution.description }}</p>
            <ul><li v-for="point in solution.points" :key="point"><Check :size="15"/>{{ point }}</li></ul>
          </div>
        </div>
      </div>
    </section>

    <section id="about" class="about section">
      <div class="wrap about-inner">
        <div><p class="eyebrow">ABOUT YONGXUN</p><h2>关于永逊</h2></div>
        <div><h3>{{ company.name }}</h3><p>{{ company.introduction }}</p><p>{{ company.approach }}</p></div>
      </div>
    </section>
  </main>
  <footer id="footer" class="site-footer">
    <FooterTopology/>
    <div class="wrap footer-inner">
      <span>© {{ new Date().getFullYear() }} {{ company.name }}</span>
      <a href="#home">返回顶部 <ArrowUp :size="14"/></a>
    </div>
  </footer>

  <dialog ref="dialog" aria-labelledby="dialog-heading" @close="dismiss" @click="($event.target === dialog) && dialog.close()">
    <article class="dialog-body">
      <button class="close-button" aria-label="关闭" @click="dialog.close()"><X :size="20"/></button>
      <template v-if="detail">
        <p class="eyebrow">{{ detail.english }}</p>
        <h2 id="dialog-heading">{{ detail.title }}</h2>
        <p class="dialog-summary">{{ detail.description }}</p>
        <ProductVisual :kind="detail.kind"/>
        <p class="audience">适用对象　{{ detail.audience }}</p>
        <dl><template v-for="[title, body] in detail.details" :key="title"><dt>{{ title }}</dt><dd>{{ body }}</dd></template></dl>
      </template>
      <template v-else>
        <p class="eyebrow">PRODUCT GUIDE</p>
        <h2 id="dialog-heading">产品手册</h2>
        <p class="dialog-summary">{{ company.name }}</p>
        <div v-for="product in products" :key="product.kind" class="guide-entry">
          <h3>{{ product.title }}</h3><p>{{ product.description }}</p>
          <p class="audience">适用对象　{{ product.audience }}</p>
          <ul><li v-for="[title, body] in product.details" :key="title"><b>{{ title }}</b>　{{ body }}</li></ul>
        </div>
        <button class="guide-button print-button" @click="printGuide"><Printer :size="16"/> 打印 / 保存 PDF</button>
      </template>
    </article>
  </dialog>
</template>
