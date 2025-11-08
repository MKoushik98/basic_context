import { useState,createContext } from "react";
import React from "react";

const Mycontext=createContext();
export const MyProvider=({children})=>{
   const [count,setCount]=useState(0);
   const increment=()=>{
    setCount(count+1);

   }
   const decrement=()=>{
    setCount(count-1);
   }
   return(
    <Mycontext.Provider value={{count,increment,decrement}}>
        {children}

    </Mycontext.Provider>
   )
}
export const useMycontext=()=>React.useContext(Mycontext);
