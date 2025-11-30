 'use client'
import { useState } from "react"
import { useRouter, useParams } from "next/navigation"

 export default function NewHabit () {
    
 const [habit, setHabit] = useState({
        title: "",
        description: ""
    })

    const router = useRouter()
    const params = useParams()

const handleChangeTitle = (e) => {
    setHabit({
        ...habit,
        title: e.target.value,
    })
    

    console.log("title",habit)
}
const handleChangeDescription = (e) => {
    setHabit({
        ...habit,
        description: e.target.value
    })
    console.log("description",habit)
}
const createHabit = async (e) => {
     try {
          e.preventDefault()
        const res = await fetch('/api/habits', {
            method: "POST",
            body: JSON.stringify(habit),
            headers: {
                "Content-Type": "application/json"
            }
        })
       
        
        const data = res.json()
        console.log(data)
      
      } catch (error) {
        console.log(error)
      }
    console.log(habit)
}
const updateHabit = async () => {
    const res = await fetch(`/api/habits/${params.id}`, {
        method: 'PUT',
        body: JSON.stringify(habit),
        headers: {
            "Content-type": "application/json"
        }
    })
     console.log(res)
}
const handleDelete = (e) => {
    const res = fetch(`/api/habits/${id}`, {
        method: "DELETE",
    })
}

const handleSubmit = async ()=> {

    if(!params.id) {
        await createHabit()
         router.push('/')
         router.refresh()
    } else {
        await updateHabit()
         router.push('/')
         router.refresh()
    }
     
}



    return (
    
        <div>
            
            <form className="display flex flex-col bg-stone-300" onSubmit={handleSubmit}>
                <h1>New habit</h1>
                <input onChange={handleChangeTitle} type="text" placeholder="Title" className="bg-white"/>
                <textarea onChange={handleChangeDescription} placeholder="description" className="bg-white"></textarea>
                 <button type="submit" className="p5 rounded-2xl bg-sky-100 cursor-pointer">
                    {
                        !params.id ? 'Save' : 'Update'
                    }
                 </button>
                     </form>
        </div>)
 }
 