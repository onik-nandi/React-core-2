import { useState } from "react"

export default function Batsman(){
    const [runs, setRuns]= useState(0);
    const handelSingle =()  =>{
        const updateRuns = runs +1;
        setRuns(updateRuns)
    }
    const handelFour =()  =>{
        const updateRuns = runs +4;
        setRuns(updateRuns)
    }
    const handelSix =()  =>{
        const updateRuns = runs +6;
        setRuns(updateRuns)
    }
    return(
        <div>
            <h3>Player: Bangla Batsman</h3>
            {
                runs >50 && <p>Your Score: 50</p> 
            }
            <h1>Score:{runs} </h1>
            <button onClick={handelSingle}>Single</button>
            <button onClick={handelFour}>Four</button>
            <button onClick={handelSix}>Six</button>
        </div>
    )
}
