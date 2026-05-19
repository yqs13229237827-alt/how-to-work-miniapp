import { create } from 'zustand'

type MiniappState = {
  answers: Record<string, string>
  likedPostIds: string[]
  setAnswer: (questionId: string, optionId: string) => void
  resetAnswers: () => void
  togglePostLike: (postId: string) => void
}

export const useMiniappStore = create<MiniappState>((set) => ({
  answers: {},
  likedPostIds: [],
  setAnswer: (questionId, optionId) =>
    set((state) => ({
      answers: {
        ...state.answers,
        [questionId]: optionId,
      },
    })),
  resetAnswers: () => set({ answers: {} }),
  togglePostLike: (postId) =>
    set((state) => ({
      likedPostIds: state.likedPostIds.includes(postId)
        ? state.likedPostIds.filter((id) => id !== postId)
        : [...state.likedPostIds, postId],
    })),
}))
