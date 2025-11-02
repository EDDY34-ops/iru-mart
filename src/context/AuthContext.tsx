import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, getStoredUser, setStoredUser } from '../lib/mockData';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load user from localStorage on mount
    const storedUser = getStoredUser();
    setUser(storedUser);
    setLoading(false);
  }, []);

  const signUp = async (email: string, password: string, fullName: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check if user already exists
    const existingUser = getStoredUser();
    if (existingUser && existingUser.email === email) {
      throw new Error('User already exists');
    }

    // Create new user
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      full_name: fullName,
      created_at: new Date().toISOString()
    };

    setStoredUser(newUser);
    setUser(newUser);
  };

  const signIn = async (email: string, password: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simple mock authentication - accept any email/password combination
    // In a real app, you'd validate against stored credentials
    const mockUser: User = {
      id: `user-${Date.now()}`,
      email,
      full_name: email.split('@')[0], // Use email prefix as name
      created_at: new Date().toISOString()
    };

    setStoredUser(mockUser);
    setUser(mockUser);
  };

  const signOut = async () => {
    setStoredUser(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
