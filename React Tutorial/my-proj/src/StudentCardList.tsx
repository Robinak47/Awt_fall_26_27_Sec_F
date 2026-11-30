import { useState } from "react"


type Student = {
    name: string,
    id: string,
    cgpa: number
}

const stu1: Student =
{
    name: "Mr. Sam",
    id: "23-99890-1",
    cgpa: 4.00
}

const stu2: Student =
{
    name: "Mr. Bug",
    id: "23-993889-2",
    cgpa: 2.00
}

export default function StudentCardList() {

    let [stu, setStu] = useState<Student>(stu1)

    function changeStudent() {
        setStu(stu2)
    }
    return (
        <>

            <div>
                <p>
                    student Name: {stu.name}
                </p>
                <p>
                    student Id: {stu.id}
                </p>
                <p>
                    student Name: {stu.cgpa}
                </p>


            </div>

            <button onClick={changeStudent}>click to change student</button>
        </>
    )
}