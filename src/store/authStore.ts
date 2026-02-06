import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'admin' | 'manager' | 'hr' | 'employee';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  avatar?: string;
  organizationId: string;
  department?: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

const mockUsers: Record<string, User> = {
  'admin@jobintech.com': {
    id: '1',
    email: 'admin@jobintech.com',
    firstName: 'Jean',
    lastName: 'Dupont',
    role: 'admin',
    organizationId: 'org-1',
    department: 'Direction',
  },
  'rh@jobintech.com': {
    id: '2',
    email: 'rh@jobintech.com',
    firstName: 'Marie',
    lastName: 'Martin',
    role: 'hr',
    organizationId: 'org-1',
    department: 'Ressources Humaines',
  },
  'manager@jobintech.com': {
    id: '3',
    email: 'manager@jobintech.com',
    firstName: 'Pierre',
    lastName: 'Bernard',
    role: 'manager',
    organizationId: 'org-1',
    department: 'Développement',
  },
  'employee@jobintech.com': {
    id: '4',
    email: 'employee@jobintech.com',
    firstName: 'Sophie',
    lastName: 'Petit',
    role: 'employee',
    organizationId: 'org-1',
    department: 'Marketing',
  },
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      login: async (email: string, password: string) => {
        set({ isLoading: true });
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const user = mockUsers[email.toLowerCase()];
        if (user && password === 'password') {
          set({ user, isAuthenticated: true, isLoading: false });
        } else {
          set({ isLoading: false });
          throw new Error('Email ou mot de passe incorrect');
        }
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      updateUser: (userData) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...userData } : null,
        }));
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
