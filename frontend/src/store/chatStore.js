import { create } from 'zustand';

export const useChatStore = create((set) => ({
    isOpen: false,
    unreadCount: 0,
    activeRecipient: null, // { id: Long, name: String, role: String }
    openChat: (recipient) => set({ isOpen: true, activeRecipient: recipient, unreadCount: 0 }),
    closeChat: () => set({ isOpen: false }),
    toggleChat: () => set((state) => ({ isOpen: !state.isOpen, unreadCount: 0 })),
    setActiveRecipient: (recipient) => set({ activeRecipient: recipient }),
    setUnreadCount: (count) => set({ unreadCount: count })
}));
