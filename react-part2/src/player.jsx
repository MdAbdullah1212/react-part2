import { useState } from "react"

export default function Players(){
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);
    const oneHandler = () =>{
        const upDateRuns = runs + 1;
        setRuns(upDateRuns)
    }
    const fourHandler = () =>{
        const fourRuns = runs + 4;
        setRuns(fourRuns)
    }
    const sixHandler = () => {
        const sixRuns = runs + 6;
        const sixRimaind = sixes + 1;
        setSixes(sixRimaind)
        setRuns(sixRuns)
    }
    return(
        <div>
            <h2>Players : Batsmane Bangladeshi</h2>
            <h3>Six Count : {sixes}</h3>
            <h1>Score : {runs}</h1>
            {
                runs > 50 && <p>Your Run is over 50</p>
            }
            <button onClick={oneHandler}>One</button>
            <button onClick={fourHandler}>Four</button>
            <button onClick={sixHandler}>six</button>
        </div>
    )
}