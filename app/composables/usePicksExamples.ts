export type PicksExample = {
  /** Private link token of the sample order: it opens in the Picks app. */
  token: string;
  title: string;
  description: string;
  judged: number;
  /** Best photos by the Overall jury, best first. */
  photos: { src: string; score: number }[];
};

/**
 * Sample rankings made on purpose with many photos (PICKS_SHOWCASE in the API):
 * baked into the prerendered page at build time, then refreshed in the browser.
 * Unlike the contests, an empty list never fails the build: the section just hides.
 */
export async function usePicksExamples() {
  const config = useRuntimeConfig();

  const fromApi = () =>
    $fetch<{ rankings: PicksExample[] }>("/api/picks/showcase", {
      baseURL: config.public.mainApiBaseUrl,
    }).then((data) => data.rankings ?? []);

  onMounted(async () => {
    try {
      examples.value = await fromApi();
    } catch {
      // The build's copy stays on screen.
    }
  });

  const { data: examples } = await useAsyncData<PicksExample[]>("picks-examples", () =>
    fromApi().catch(() => []),
  );

  return { examples: computed(() => examples.value ?? []) };
}
