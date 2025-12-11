import { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signup: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Carregar usuário do localStorage ao iniciar
  useEffect(() => {
    const storedUser = localStorage.getItem('discUser');
    const storedPassword = localStorage.getItem('discPassword');
    
    if (storedUser && storedPassword) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Erro ao carregar usuário:', error);
        localStorage.removeItem('discUser');
        localStorage.removeItem('discPassword');
      }
    }
    setIsLoading(false);
  }, []);

  const signup = async (name: string, email: string, password: string) => {
    // Validar se usuário já existe
    const existingUsers = JSON.parse(localStorage.getItem('discUsers') || '[]');
    
    if (existingUsers.some((u: any) => u.email === email)) {
      throw new Error('Este email já está cadastrado');
    }

    // Validar senha
    if (password.length < 6) {
      throw new Error('A senha deve ter no mínimo 6 caracteres');
    }

    // Criar novo usuário
    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      email,
      createdAt: new Date().toISOString()
    };

    // Salvar usuário na lista de usuários
    existingUsers.push({
      id: newUser.id,
      name,
      email,
      password, // Em produção, isso deveria ser hasheado
      createdAt: newUser.createdAt
    });

    localStorage.setItem('discUsers', JSON.stringify(existingUsers));
    
    // Fazer login automático
    localStorage.setItem('discUser', JSON.stringify(newUser));
    localStorage.setItem('discPassword', password);
    
    setUser(newUser);
  };

  const login = async (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('discUsers') || '[]');
    
    const foundUser = users.find((u: any) => u.email === email && u.password === password);
    
    if (!foundUser) {
      throw new Error('Email ou senha incorretos');
    }

    const userData: User = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
      createdAt: foundUser.createdAt
    };

    localStorage.setItem('discUser', JSON.stringify(userData));
    localStorage.setItem('discPassword', password);
    
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('discUser');
    localStorage.removeItem('discPassword');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        signup,
        login,
        logout,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};
