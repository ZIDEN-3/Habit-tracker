import Link from 'next/link'
import React from 'react'
export default function HabitCard({ habit }) {

   

    return (
         <Link href={`/habits/${habit._id}`}>
         <div key={habit._id} className="bg-blue-400 m-5 w-28 text-white">
          <h1>{habit.title}</h1>
          <p>{habit.description}</p>
        </div>
         </Link>
    )
}