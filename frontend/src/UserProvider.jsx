import { createContext,useState,useEffect } from "react";

export const Usercontext = createContext(null);

export const UserProvider = ({children}) =>{
   const [user,setUser] = useState(() => {
     // Initialize from localStorage
     return localStorage.getItem('user') || '';
   });

   const update = (name) =>{
     setUser(name);
     // Persist to localStorage
     if (name) {
       localStorage.setItem('user', name);
     } else {
       localStorage.removeItem('user');
     }
   }

    return(
        <Usercontext.Provider value={{user,update}}>
            {children}
        </Usercontext.Provider>
    )
}


