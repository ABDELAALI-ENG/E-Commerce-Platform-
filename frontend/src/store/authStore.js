import { create } from 'zustand';
import api from '../utils/api';

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  
  login: async (email, password) => {
    try {
      const { data } = await api.post('/users/login', { email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      set({ user: data, isAuthenticated: true });
      return data;
    } catch (error) {
      throw error;
    }
  },
  
  register: async (userData) => {
    try {
      const { data } = await api.post('/users/register', userData);
      localStorage.setItem('userInfo', JSON.stringify(data));
      set({ user: data, isAuthenticated: true });
      return data;
    } catch (error) {
      throw error;
    }
  },
  
  logout: () => {
    localStorage.removeItem('userInfo');
    set({ user: null, isAuthenticated: false });
  },
  
  loadUser: () => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      set({ user: JSON.parse(userInfo), isAuthenticated: true });
    }
  }
}));

export default useAuthStore;
