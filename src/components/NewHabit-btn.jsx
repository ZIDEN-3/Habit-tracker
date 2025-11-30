import Link from "next/link"

export default function NewHabitBtn () {
    
    return (
        <button className="bg-sky-400 text-white p10"><Link href={'/habits/new'}>Add Habit</Link></button>
    )
}