import { create } from 'zustand';

interface AppState {
  selectedClass: string | null;
  selectedSubject: string | null;
  setSelectedClass: (className: string | null) => void;
  setSelectedSubject: (subjectName: string | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  selectedClass: null,
  selectedSubject: null,
  setSelectedClass: (className) => set({ selectedClass: className, selectedSubject: null }),
  setSelectedSubject: (subjectName) => set({ selectedSubject: subjectName }),
}));
