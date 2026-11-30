import { useEffect, useState } from "react"
import AdminHome from "./AdminHome"
import Card from "./Card"
import Footer from "./Footer"
import Header from "./Header"
import LoginPage from "./LoginPage"
import MenuBar from "./MenuBar"
import MyButton from "./MyButton"
import NamePlate from "./NamePlate"
import StudentCardList from "./StudentCardList"
import axios from "axios"

export type cardData =
    {
        name: string,
        designation: string,
        organisation: string
    }

type Post = {
    useId: number,
    id: number,
    title: string,
    body: string

}

const obj1: cardData =
{
    name: "Mr. Jensen",
    designation: "CEO",
    organisation: "NVIDIA"

}

const obj2: cardData =
{
    name: "Mr. Sam",
    designation: "Founder",
    organisation: "OpenAi"

}

const obj3: cardData =
{
    name: "Mr. Oggy",
    designation: "CTO",
    organisation: "SSS"

}

let objArr: cardData[] = [obj1, obj2, obj3]

export default function Home() {

    let isAdminLoggedIn: boolean = false;
    let [posts, setPosts] = useState<Post[]>([])

    useEffect(() => {

        async function getData() {
            const response = await axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts")
            setPosts(response.data)

        }

        getData()

    }, [])
    return (
        <>
            <Header></Header>

            <h1>Hello Students</h1>
            <Card obj={obj1}></Card><br></br>
            <Card obj={obj2}></Card><br></br>

            <MyButton></MyButton>
            <MyButton></MyButton>
            <NamePlate></NamePlate><br>
            </br>
            <StudentCardList></StudentCardList>


            {
                (isAdminLoggedIn) ? (<AdminHome></AdminHome>) : (<LoginPage></LoginPage>)
            }

            <br></br>
            {objArr.map((o, index) => (
                <div key={index}>
                    <p> name:{o.name}</p>
                    <p> designation: {o.designation}</p>
                    <p> organisation: {o.organisation}</p>
                </div>
            ))}

            <div>
                {
                    posts.map((p, index) => (
                        <div className="myPost" key={index}>
                            <p>
                                userId: {p.useId}
                            </p>
                            <p>
                                Id: {p.id}
                            </p>
                            <p>
                                Title:{p.title}
                            </p>
                            <p>
                                body: {p.body}
                            </p>
                        </div>
                    ))
                }
            </div>



        </>

    )
}