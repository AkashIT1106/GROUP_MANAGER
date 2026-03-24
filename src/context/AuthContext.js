import { createContext, useContext, useEffect, useReducer } from 'react';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      localStorage.setItem('user', JSON.stringify(action.payload.user));
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        user: action.payload.user
      };
    case 'LOAD_SESSION':
      return {
        ...state,
        isLoading: false,
        isAuthenticated: true,
        user: action.payload.user
      };
    case 'AUTH_READY':
      return {
        ...state,
        isLoading: false
      };
    case 'LOGOUT':
      localStorage.removeItem('user');
      return {
        isLoading: false,
        isAuthenticated: false,
        user: null
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    isLoading: true,
    isAuthenticated: false,
    user: null
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('user');

    if (!savedUser) {
      dispatch({ type: 'AUTH_READY' });
      return;
    }

    try {
      dispatch({
        type: 'LOAD_SESSION',
        payload: {
          user: JSON.parse(savedUser)
        }
      });
    } catch (error) {
      localStorage.removeItem('user');
      dispatch({ type: 'AUTH_READY' });
    }
  }, []);

  const login = (user) => {
    dispatch({
      type: 'LOGIN_SUCCESS',
      payload: { user }
    });
  };

  const logout = () => dispatch({ type: 'LOGOUT' });

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
