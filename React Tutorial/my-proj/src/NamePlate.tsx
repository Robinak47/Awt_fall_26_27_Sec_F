import { useState } from "react"



export default function NamePlate() {

    let [name, setName] = useState<string>("Tom")
    function updateName() {
        setName("Meow")
    }
    return (
        <div>
            <p> name: {name}</p>
            <button onClick={updateName}> click to change name</button>
        </div>
    )
}