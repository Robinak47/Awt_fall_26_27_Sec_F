import { useEffect, useState } from "react"



export default function MyButton() {
    let [count, setCount] = useState<number>(0)

    useEffect(() => {
        console.log(`button clicked: ${count}`)
    })

    function updateCounter() {
        setCount(count++)
    }


    return (
        <button onClick={updateCounter}> click: {count} </button>
    )
}