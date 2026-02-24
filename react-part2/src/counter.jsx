import { useState } from "react"

export default function Counter(){
    const [count, setCount] = useState(0);
    const handle = () =>{
        const newCount = count + 1;
        setCount(newCount)
    }
    const styles={
        border:'5px solid green',
        padding:'10px',
        margin:'10px',
        width:'550px'
    }
    return(
        <div style={styles}>
            <h2>Count : {count}</h2>
            <button onClick={handle}>Add</button>
        </div>
    )
}