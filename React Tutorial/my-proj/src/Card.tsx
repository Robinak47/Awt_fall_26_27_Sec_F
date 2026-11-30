import type { cardData } from "./Home"


interface cardDataObj {
    obj: cardData,
}


export default function Card({ obj }: cardDataObj) {
    return (
        <div className="myCard">
            <span> Name: {obj.name}</span>
            <span> Designation: {obj.designation} </span>
            <span>Organisation: {obj.organisation}</span>
        </div>
    )
}

