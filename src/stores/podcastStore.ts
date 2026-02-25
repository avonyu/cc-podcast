import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Podcast {
  id: string;
  title: string;
  description: string | null;
  audioUrl: string;
  coverImage?: string | null;
  authorId: string;
  authorName?: string | null;
  publishedAt: string;
}

interface PodcastState {
  podcasts: Podcast[];
  currentPodcast: Podcast | null;
  isPlaying: boolean;
  setPodcasts: (podcasts: Podcast[]) => void;
  addPodcast: (podcast: Podcast) => void;
  setCurrentPodcast: (podcast: Podcast | null) => void;
  setIsPlaying: (playing: boolean) => void;
  clearPodcastState: () => void;
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
}

export const usePodcastStore = create<PodcastState>()(
  persist(
    (set) => ({
      podcasts: [],
      currentPodcast: null,
      isPlaying: false,
      setPodcasts: (podcasts) => set({ podcasts }),
      addPodcast: (podcast) => set((state) => ({ podcasts: [podcast, ...state.podcasts] })),
      setCurrentPodcast: (podcast) => set({ currentPodcast: podcast }),
      setIsPlaying: (playing) => set({ isPlaying: playing }),
      clearPodcastState: () => set({
        podcasts: [],
        currentPodcast: null,
        isPlaying: false,
      }),
      _hasHydrated: false,
      setHasHydrated: (state) => set({ _hasHydrated: state }),
    }),
    {
      name: 'podcast-platform-storage',
      partialize: (state) => ({
        podcasts: state.podcasts,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
