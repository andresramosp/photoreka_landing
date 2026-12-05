<template>
  <div class="pc-carousel" :class="layoutClass">
    <ContestSectionHead :title="title" :count="count">
      <template v-if="$slots.note" #default><slot name="note" /></template>
      <template v-if="overflows" #aside>
        <div class="pc-carousel__arrows">
          <button
            type="button"
            class="pc-carousel__arrow"
            :disabled="!canPrev"
            aria-label="Previous contests"
            @click="page(-1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </button>
          <button
            type="button"
            class="pc-carousel__arrow"
            :disabled="!canNext"
            aria-label="Next contests"
            @click="page(1)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>
      </template>
    </ContestSectionHead>

    <!-- One row only: the rest of the list is a scroll (or an arrow) away. -->
    <div ref="track" class="pc-carousel__track" @scroll.passive="update">
      <slot />
    </div>
  </div>
</template>

<script setup>
import ContestSectionHead from "~/components/contests/ContestSectionHead.vue";

const props = defineProps({
  title: { type: String, required: true },
  count: { type: Number, default: null },
  /** How many cards the track holds: one or two get wider cards. */
  size: { type: Number, required: true },
});

const track = ref(null);
const canPrev = ref(false);
const canNext = ref(false);
const overflows = ref(false);

const layoutClass = computed(() => {
  if (props.size === 1) return "pc-carousel--one";
  return props.size === 2 ? "pc-carousel--two" : "";
});

function update() {
  const el = track.value;
  if (!el) return;
  const max = el.scrollWidth - el.clientWidth;
  overflows.value = max > 2;
  canPrev.value = el.scrollLeft > 2;
  canNext.value = el.scrollLeft < max - 2;
}

// A page is what is on screen; the snap points land it on a card's edge.
function page(direction) {
  const el = track.value;
  if (!el) return;
  el.scrollBy({ left: direction * el.clientWidth, behavior: "smooth" });
}

let observer = null;
onMounted(() => {
  update();
  observer = new ResizeObserver(update);
  observer.observe(track.value);
});
onBeforeUnmount(() => observer?.disconnect());
watch(() => props.size, () => nextTick(update));
</script>

<style scoped>
.pc-carousel {
  --pc-carousel-gap: clamp(14px, 1.6vw, 22px);
  /* Room for the card shadow (--lx-shadow-md reaches ~30px sideways and
     ~60px down on hover) and the hover lift, which a scroll box would clip. */
  --pc-bleed-top: 12px;
  --pc-bleed-side: 30px;
  --pc-bleed-bottom: 64px;
  --pc-carousel-per-view: 3;
}

.pc-carousel__track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc(
    (100% - (var(--pc-carousel-per-view) - 1) * var(--pc-carousel-gap)) /
      var(--pc-carousel-per-view)
  );
  gap: var(--pc-carousel-gap);
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--pc-bleed-side);
  scrollbar-width: none;
  padding: var(--pc-bleed-top) var(--pc-bleed-side) var(--pc-bleed-bottom);
  margin: calc(var(--pc-bleed-top) * -1) calc(var(--pc-bleed-side) * -1)
    calc(var(--pc-bleed-bottom) * -1);
}

.pc-carousel__track::-webkit-scrollbar {
  display: none;
}

.pc-carousel__track > :deep(*) {
  scroll-snap-align: start;
}

.pc-carousel--two {
  --pc-carousel-per-view: 2;
}

.pc-carousel--one .pc-carousel__track {
  grid-auto-columns: minmax(0, 720px);
}

.pc-carousel__arrows {
  display: flex;
  gap: 0.5rem;
}

.pc-carousel__arrow {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  padding: 0;
  border: 1px solid var(--lx-line-2);
  border-radius: 999px;
  background: var(--lx-surface-2, transparent);
  color: var(--lx-text);
  cursor: pointer;
  transition:
    border-color 0.3s ease,
    background-color 0.3s ease,
    opacity 0.3s ease;
}

.pc-carousel__arrow svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pc-carousel__arrow:hover:not(:disabled) {
  border-color: var(--lx-text);
}

.pc-carousel__arrow:focus-visible {
  outline: 2px solid var(--lx-text);
  outline-offset: 2px;
}

.pc-carousel__arrow:disabled {
  opacity: 0.35;
  cursor: default;
}

@media (max-width: 1023px) {
  .pc-carousel {
    --pc-carousel-per-view: 2;
  }
}

/* Phones: one card and the edge of the next, so the row reads as swipeable. */
@media (max-width: 640px) {
  /* No wider than the container's side padding, or the page scrolls sideways. */
  .pc-carousel {
    --pc-bleed-side: 18px;
  }

  .pc-carousel .pc-carousel__track {
    grid-auto-columns: 86%;
  }

  .pc-carousel--one .pc-carousel__track {
    grid-auto-columns: 100%;
  }
}
</style>
