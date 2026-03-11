import { create } from 'zustand';

function makeId() {
  return Math.random().toString(36).slice(2);
}

export const useToastStore = create((set, get) => ({
  toasts: [],
  push: (toast) => {
    const id = toast?.id || makeId();
    const entry = {
      id,
      type: toast?.type || 'info', // info | success | error
      title: toast?.title || '',
      message: toast?.message || '',
      createdAt: Date.now(),
      durationMs: toast?.durationMs ?? 3500
    };

    set((state) => ({ toasts: [...state.toasts, entry] }));

    const duration = entry.durationMs;
    if (duration > 0) {
      window.setTimeout(() => {
        get().dismiss(id);
      }, duration);
    }

    return id;
  },
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
  clear: () => set({ toasts: [] })
}));

