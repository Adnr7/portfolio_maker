import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      loading: false,

      // Initialize auth state from Supabase session
      initialize: async () => {
        if (!isSupabaseConfigured()) return;

        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            set({
              user: {
                id: session.user.id,
                email: session.user.email,
                name: session.user.user_metadata?.name || session.user.email.split('@')[0],
                ...session.user.user_metadata
              },
              isAuthenticated: true
            });
          }
        } catch (error) {
          console.error('Failed to initialize auth:', error);
        }
      },

      login: async (email, password) => {
        // Use Supabase if configured
        if (isSupabaseConfigured()) {
          set({ loading: true });
          try {
            const { data, error } = await supabase.auth.signInWithPassword({
              email,
              password
            });

            if (error) {
              set({ loading: false });
              return { success: false, error: error.message };
            }

            const user = {
              id: data.user.id,
              email: data.user.email,
              name: data.user.user_metadata?.name || email.split('@')[0],
              ...data.user.user_metadata
            };

            set({ user, isAuthenticated: true, loading: false });
            return { success: true };
          } catch (error) {
            set({ loading: false });
            return { success: false, error: error.message };
          }
        }

        // Fallback to localStorage (for local development without Supabase)
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
          const { password: _, ...userWithoutPassword } = user;
          set({ user: userWithoutPassword, isAuthenticated: true });
          return { success: true };
        }
        return { success: false, error: 'Invalid credentials' };
      },

      register: async (userData) => {
        // Use Supabase if configured
        if (isSupabaseConfigured()) {
          set({ loading: true });
          try {
            const { data, error } = await supabase.auth.signUp({
              email: userData.email,
              password: userData.password,
              options: {
                data: {
                  name: userData.name,
                  plan: 'free'
                }
              }
            });

            if (error) {
              set({ loading: false });
              return { success: false, error: error.message };
            }

            // Create user settings record
            if (data.user) {
              await supabase.from('user_settings').insert({
                user_id: data.user.id,
                theme: 'dark',
                industry: 'photography'
              });
            }

            const user = {
              id: data.user.id,
              email: data.user.email,
              name: userData.name,
              plan: 'free'
            };

            set({ user, isAuthenticated: true, loading: false });
            return { success: true };
          } catch (error) {
            set({ loading: false });
            return { success: false, error: error.message };
          }
        }

        // Fallback to localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        if (users.find(u => u.email === userData.email)) {
          return { success: false, error: 'Email already exists' };
        }

        const newUser = {
          id: `user-${Date.now()}`,
          ...userData,
          createdAt: new Date().toISOString(),
          plan: 'free',
          usageStats: {
            portfolios: 0,
            storage: 0,
            views: 0
          }
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        const { password: _, ...userWithoutPassword } = newUser;
        set({ user: userWithoutPassword, isAuthenticated: true });
        return { success: true };
      },

      logout: async () => {
        if (isSupabaseConfigured()) {
          await supabase.auth.signOut();
        }
        set({ user: null, isAuthenticated: false });
      },

      updateProfile: async (updates) => {
        const currentUser = get().user;
        if (!currentUser) return { success: false };

        if (isSupabaseConfigured()) {
          try {
            const { error } = await supabase.auth.updateUser({
              data: updates
            });

            if (error) {
              return { success: false, error: error.message };
            }

            set({ user: { ...currentUser, ...updates } });
            return { success: true };
          } catch (error) {
            return { success: false, error: error.message };
          }
        }

        // Fallback to localStorage
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const updatedUsers = users.map(u =>
          u.id === currentUser.id ? { ...u, ...updates } : u
        );
        localStorage.setItem('users', JSON.stringify(updatedUsers));

        set({ user: { ...currentUser, ...updates } });
        return { success: true };
      },

      resetPassword: async (email) => {
        if (isSupabaseConfigured()) {
          try {
            const { error } = await supabase.auth.resetPasswordForEmail(email, {
              redirectTo: `${window.location.origin}/reset-password`
            });

            if (error) {
              return { success: false, error: error.message };
            }

            return { success: true, message: 'Password reset link sent to email' };
          } catch (error) {
            return { success: false, error: error.message };
          }
        }

        // Fallback
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email);

        if (user) {
          return { success: true, message: 'Password reset link sent to email' };
        }
        return { success: false, error: 'Email not found' };
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated })
    }
  )
);

// Initialize auth state on load
if (isSupabaseConfigured()) {
  useAuthStore.getState().initialize();

  // Listen for auth changes
  supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_IN' && session?.user) {
      useAuthStore.setState({
        user: {
          id: session.user.id,
          email: session.user.email,
          name: session.user.user_metadata?.name || session.user.email.split('@')[0],
          ...session.user.user_metadata
        },
        isAuthenticated: true
      });
    } else if (event === 'SIGNED_OUT') {
      useAuthStore.setState({ user: null, isAuthenticated: false });
    }
  });
}

export default useAuthStore;
