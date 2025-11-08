import React from "react";
import { useMycontext } from "./MyContext";
const Counter=()=>{
    const {count,increment,decrement}=useMycontext();
    return(
        <div>
            <h3>Counter is : {count}</h3>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
        </div>
    )
}
export default Counter;