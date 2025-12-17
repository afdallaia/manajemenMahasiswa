// Authentication Service using localStorage

interface User {
  username: string;
  email: string;
  role: string;
}

interface AuthResponse {
  success: boolean;
  message?: string;
  user?: User;
}

// Hardcoded users for demo (in production, this would be API calls)
const DEMO_USERS = [
  {
    username: 'admin',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'Administrator'
  },
  {
    username: 'user',
    email: 'user@example.com',
    password: 'user123',
    role: 'User'
  }
];

const AUTH_STORAGE_KEY = 'auth_user';

export const authService = {
  // Login function
  login(username: string, password: string): AuthResponse {
    const user = DEMO_USERS.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      const authUser: User = {
        username: user.username,
        email: user.email,
        role: user.role
      };
      
      // Save to localStorage
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authUser));
      
      return {
        success: true,
        message: 'Login berhasil!',
        user: authUser
      };
    }

    return {
      success: false,
      message: 'Username atau password salah!'
    };
  },

  // Logout function
  logout(): void {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  },

  // Get current user
  getCurrentUser(): User | null {
    const userStr = localStorage.getItem(AUTH_STORAGE_KEY);
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }
};
