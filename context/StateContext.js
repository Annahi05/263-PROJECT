"use client";
import { useRouter } from 'next/router';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { onIdTokenChanged } from 'firebase/auth';
import { auth } from '@/backend/Firebase';

const Context = createContext({
  user: null,
  setUser: () => {},
  authReady: false,
  level:1,
  setLevel:()=>{},
});


export const StateContext = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [level,setLevel]=useState(1);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, (firebaseUser) => {
      setUser(firebaseUser || null);
      setAuthReady(true);
    });

    return()=> unsubscribe(); 
  }, []);
  console.log("StateContext provider mounted");
  return (
    <Context.Provider
      value={{
        user,
        setUser,
        authReady,
        level,
        setLevel,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export const useStateContext = () => useContext(Context);
