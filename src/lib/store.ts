import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Podcast {
  id: string;
  title: string;
  description: string | null;
  audioUrl: string;
  coverImage?: string | null;
  authorId: string;
  authorName?: string | null;
  publishedAt: string;
}

interface AppState {
  // 用户认证状态
  user: { id: string; email: string; name?: string; image?: string } | null;
  setUser: (user: AppState['user']) => void;
  // 播客列表
  podcasts: Podcast[];
  setPodcasts: (podcasts: Podcast[]) => void;
  addPodcast: (podcast: Podcast) => void;
  // 当前播放的播客
  currentPodcast: Podcast | null;
  setCurrentPodcast: (podcast: Podcast | null) => void;
  // 播放状态
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  // 搜索查询
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  // 清空状态（用于登出）
  clearStore: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      podcasts: [],
      setPodcasts: (podcasts) => set({ podcasts }),
      addPodcast: (podcast) => set((state) => ({ podcasts: [podcast, ...state.podcasts] })),
      currentPodcast: null,
      setCurrentPodcast: (podcast) => set({ currentPodcast: podcast }),
      isPlaying: false,
      setIsPlaying: (playing) => set({ isPlaying: playing }),
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
      clearStore: () => set({
        user: null,
        podcasts: [],
        currentPodcast: null,
        isPlaying: false,
        searchQuery: '',
      }),
    }),
    {
      name: 'podcast-platform-storage',
      // 仅持久化部分状态
      partialize: (state) => ({
        user: state.user,
        podcasts: state.podcasts,
      }),
    }
  )
);