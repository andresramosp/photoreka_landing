<template>
  <div class="pkx-grid">
    <article
      v-for="(example, i) in examples"
      :key="example.token"
      v-reveal="80 + i * 80"
      class="pkx-card"
    >
      <a
        class="pkx-mosaic"
        :href="linkTo(example)"
        target="_blank"
        rel="noopener"
        :aria-label="`Open the ranking: ${example.title}`"
        @click="track(i)"
      >
        <span
          v-for="(photo, rank) in example.photos.slice(0, MOSAIC_PHOTOS)"
          :key="photo.src"
          class="pkx-tile"
          :class="{ 'pkx-tile--first': rank === 0 }"
        >
          <img :src="photo.src" alt="" loading="lazy" />
          <span class="pkx-rank">{{ String(rank + 1).padStart(2, "0") }}</span>
          <span v-if="rank === 0" class="pkx-score">{{ formatScore(photo.score) }}</span>
        </span>
      </a>
      <div class="pkx-body">
        <p class="pkx-count">{{ formatCount(example.judged) }} photos ranked</p>
        <h3 class="pkx-title">{{ example.title }}</h3>
        <p v-if="example.description" class="pkx-description">{{ example.description }}</p>
        <LxButton size="sm" variant="ghost" icon="external" :href="linkTo(example)" target="_blank" @click="track(i)">
          Open the full ranking
        </LxButton>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import type { PicksExample } from "~/composables/usePicksExamples";
import { PICKS_APP_URL, formatScore } from "~/utils/picksShowcase";
import { trackUserAction } from "~/utils/analytics";

defineProps<{ examples: PicksExample[] }>();

const MOSAIC_PHOTOS = 5;

const formatCount = (n: number) => new Intl.NumberFormat("en-US").format(n);
const linkTo = (example: PicksExample) => `${PICKS_APP_URL}/${example.token}`;
const track = (index: number) =>
  trackUserAction("open_picks_example", `ai_photo_picks_example_${index + 1}`);
</script>

<style scoped>
.pkx-grid {
  display: grid;
  /* Fixed-width cards, centred: one sample alone does not stretch across the page. */
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 400px));
  justify-content: center;
  gap: 24px;
}

.pkx-card {
  display: flex;
  flex-direction: column;
  border-radius: var(--lx-radius-lg);
  overflow: hidden;
  background: var(--lx-surface);
  border: 1px solid var(--lx-line-2);
  box-shadow: var(--lx-shadow-md);
}

/* The No. 1 photo on the left, the next four in a 2 × 2 block. */
.pkx-mosaic {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  grid-template-rows: repeat(2, 1fr);
  gap: 3px;
  aspect-ratio: 16 / 10;
  background: var(--lx-shot-bg);
}

.pkx-tile {
  position: relative;
  overflow: hidden;
  background: var(--lx-shot-bg);
}

.pkx-tile--first {
  grid-row: 1 / -1;
}

.pkx-tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s var(--lx-ease);
}

.pkx-mosaic:hover .pkx-tile img {
  transform: scale(1.04);
}

.pkx-rank {
  position: absolute;
  top: 6px;
  left: 8px;
  font-family: var(--lx-font-display);
  font-style: italic;
  font-weight: 300;
  font-size: 1.1rem;
  line-height: 1;
  color: rgba(255, 255, 255, 0.92);
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.6);
}

.pkx-tile--first .pkx-rank {
  font-size: 2.4rem;
  top: 8px;
  left: 12px;
  background: var(--pk-gold-gradient, linear-gradient(135deg, #ffe3a3, #f4b740 45%, #d4861c));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: none;
}

.pkx-score {
  position: absolute;
  right: 10px;
  bottom: 10px;
  padding: 3px 10px;
  border-radius: 999px;
  font-family: var(--lx-font-display);
  font-size: 0.9rem;
  color: #fff;
  background: rgba(8, 8, 12, 0.65);
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.pkx-body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 20px 22px 22px;
}

.pkx-count {
  margin: 0;
  font-size: var(--lx-fs-xs);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--lx-text-3);
}

.pkx-title {
  margin: 0;
  font-family: var(--lx-font-display);
  font-size: var(--lx-fs-h3);
  font-weight: 400;
  color: var(--lx-text);
}

.pkx-description {
  margin: 0 0 6px;
  font-size: var(--lx-fs-sm);
  color: var(--lx-text-2);
}
</style>
