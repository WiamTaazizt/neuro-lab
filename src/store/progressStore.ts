import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type ProgressState = {
    completedLessons: string[]
    xp: number
    streak: number
    studyMinutes: number
    dailyGoal: number
    theme: 'dark' | 'light'
    notes: Record<string, string>
    quizScores: Record<string, number>
    language: string
    completeLesson: (id: string) => void
    setTheme: (theme: 'dark' | 'light') => void
    saveNote: (id: string, note: string) => void
    setQuizScore: (id: string, score: number) => void
    setLanguage: (language: string) => void
}

export const useProgressStore = create<ProgressState>()(
    persist(
        (set) => ({
            completedLessons: [], xp: 0, streak: 0, studyMinutes: 0, dailyGoal: 20,
            theme: 'dark', notes: {}, quizScores: {}, language: 'en',
            completeLesson: (id) => set((state) => state.completedLessons.includes(id)
                ? state
                : { completedLessons: [...state.completedLessons, id], xp: state.xp + 100, studyMinutes: state.studyMinutes + 12 }),
            setTheme: (theme) => set({ theme }),
            saveNote: (id, note) => set((state) => ({ notes: { ...state.notes, [id]: note } })),
            setQuizScore: (id, score) => set((state) => ({ quizScores: { ...state.quizScores, [id]: score } })),
            setLanguage: (language) => set({ language }),
        }),
        { name: 'neurolab-progress' },
    ),
)
