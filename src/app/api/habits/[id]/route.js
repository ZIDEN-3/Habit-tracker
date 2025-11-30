import { NextResponse } from "next/server"
import Habit from "../../../../models/Habit"
import { connectDB } from "../../../../utils/db"


export async function GET (req, { params }) {
   try {

     await connectDB()
     const { id } = await params 
     const habitFound = await Habit.findById(id)
      if (!habitFound) return NextResponse.json({ message: "task not found" }, { status: 404 })
     return NextResponse.json(habitFound)

   } catch (error) {
    console.log(error)
    return NextResponse.json({ message: "Server error" })
   }
}

export async function DELETE (req, { params }) {
   try {
      await connectDB()
     const { id } = await params
    const habitDeleted = await Habit.findByIdAndDelete(id)
     if (!habitFound) return NextResponse.json({ message: "habit not found" }, { status: 404 })
          return NextResponse.json(habitDeleted)
   } catch (error) {
    console.error(error)
    return NextResponse.json({ message: "Server error" })
   }
}

export async function PUT (req, { params }) {
   try {
      await connectDB()
      const data = await req.json()
      const { id } = await params
      console.log(data)
   const habitUpdated = await Habit.findByIdAndUpdate(id, data, {
      new: true,
   })
   if(!habitUpdated) return NextResponse.json({ message: "Habit not found"}, {status:404})
      return NextResponse.json(habitUpdated)
   } catch (error) {
      console.log(error)
      return NextResponse.json(error.message)
   }
}