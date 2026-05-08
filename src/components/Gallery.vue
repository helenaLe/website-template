<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'

export interface GalleryImage {
  src: string
  alt: string
  caption?: string
  width?: number
  height?: number
}

const props = withDefaults(
  defineProps<{
    images: GalleryImage[]
    columns?: number
  }>(),
  { columns: 3 },
)

const open = ref(false)
const activeIndex = ref(0)

const cols = computed(() => `repeat(${props.columns}, minmax(0, 1fr))`)
const active = computed(() => props.images[activeIndex.value])

function openAt(i: number) {
  activeIndex.value = i
  open.value = true
}

function close() {
  open.value = false
}

function next() {
  activeIndex.value = (activeIndex.value + 1) % props.images.length
}

function prev() {
  activeIndex.value = (activeIndex.value - 1 + props.images.length) % props.images.length
}

function onKey(e: KeyboardEvent) {
  if (!open.value) return
  if (e.key === 'Escape') {
    e.preventDefault()
    close()
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    next()
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault()
    prev()
  }
}

watch(open, (isOpen) => {
  if (typeof document === 'undefined') return
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  if (typeof document !== 'undefined') document.body.style.overflow = ''
})
</script>

<template>
  <figure class="not-prose">
    <ul
      class="grid gap-3 sm:gap-4"
      :style="{ gridTemplateColumns: cols }"
      role="list"
    >
      <li v-for="(img, i) in images" :key="img.src">
        <button
          type="button"
          class="border-border focus-visible:ring-ring block w-full overflow-hidden rounded-md border focus:outline-none focus-visible:ring-2"
          :aria-label="img.alt"
          @click="openAt(i)"
        >
          <img
            :src="img.src"
            :alt="img.alt"
            :width="img.width"
            :height="img.height"
            loading="lazy"
            decoding="async"
            class="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
        </button>
        <figcaption v-if="img.caption" class="text-muted-foreground mt-2 text-xs">
          {{ img.caption }}
        </figcaption>
      </li>
    </ul>

    <Teleport to="body">
      <Transition name="lightbox">
        <div
          v-if="open && active"
          role="dialog"
          aria-modal="true"
          :aria-label="active.alt"
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8"
          @click.self="close"
        >
          <button
            type="button"
            class="absolute right-4 top-4 rounded-md p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Close"
            @click="close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="size-6"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          <button
            v-if="images.length > 1"
            type="button"
            class="absolute left-4 rounded-md p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Previous"
            @click.stop="prev"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="size-7"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <figure class="flex max-h-full max-w-5xl flex-col items-center">
            <img
              :src="active.src"
              :alt="active.alt"
              class="max-h-[80vh] w-auto rounded-md object-contain"
            />
            <figcaption
              v-if="active.caption"
              class="mt-3 text-center text-sm text-white/80"
            >
              {{ active.caption }}
            </figcaption>
          </figure>

          <button
            v-if="images.length > 1"
            type="button"
            class="absolute right-4 rounded-md p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Next"
            @click.stop="next"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="size-7"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </Transition>
    </Teleport>
  </figure>
</template>

<style scoped>
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.2s ease;
}
.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}
</style>
