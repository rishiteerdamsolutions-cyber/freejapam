import { create } from 'zustand';

export const useAuthStore = create<{ user: null; loading: false }>(() => ({
  user: null,
  loading: false,
}));
