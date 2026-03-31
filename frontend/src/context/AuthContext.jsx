import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext(null);

const AuthContextProvider = (props) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [userName, setUserName] = useState(localStorage.getItem('userName'));

  useEffect(() => {
    if (token) {
      const name = localStorage.getItem('userName');
      setUser({ loggedIn: true, name });
      setUserName(name);
    }
  }, [token]);

  const login = async (email, password) => {
    try {
      const response = await axios.post('/api/user/login', { email, password });
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('userName', response.data.name);
        setUser({ loggedIn: true, name: response.data.name });
        setUserName(response.data.name);
        return { success: true };
      } else {
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      return { success: false, message: 'Error logging in' };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await axios.post('/api/user/register', { name, email, password });
      if (response.data.success) {
        // After successful register, login the user
        const loginResult = await login(email, password);
        return loginResult;
      } else {
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      return { success: false, message: 'Error registering' };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setUserName(null);
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
  };

  const contextValue = {
    user,
    token,
    userName,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;