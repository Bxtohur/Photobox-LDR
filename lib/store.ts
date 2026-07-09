import { create } from 'zustand';

interface PhotoStore {
  // Auth
  sessionId: string | null;
  isAuthenticated: boolean;
  setSessionId: (id: string) => void;
  clearAuth: () => void;

  // Capture
  photos: string[];
  isCapturing: boolean;
  captureCount: number;
  addPhoto: (photo: string) => void;
  setIsCapturing: (state: boolean) => void;
  resetCapture: () => void;

  // Settings
  sessionPassword: string;
  setSessionPassword: (pwd: string) => void;
}

export const usePhotoStore = create<PhotoStore>((set) => ({
  // Auth defaults
  sessionId: null,
  isAuthenticated: false,
  setSessionId: (id: string) =>
    set({ sessionId: id, isAuthenticated: true }),
  clearAuth: () =>
    set({ sessionId: null, isAuthenticated: false, photos: [] }),

  // Capture defaults
  photos: [],
  isCapturing: false,
  captureCount: 0,
  addPhoto: (photo: string) =>
    set((state) => ({
      photos: [...state.photos, photo],
      captureCount: state.photos.length + 1,
    })),
  setIsCapturing: (state: boolean) =>
    set({ isCapturing: state }),
  resetCapture: () =>
    set({ photos: [], isCapturing: false, captureCount: 0 }),

  // Settings defaults
  sessionPassword: '',
  setSessionPassword: (pwd: string) =>
    set({ sessionPassword: pwd }),
}));
