import { connectDB } from '../../../utils/db'
import Habit from '../../../models/Habit'
import { NextResponse } from 'next/server'

export async function GET () {
   try {
     connectDB()
    const habits = await Habit.find()
    return NextResponse.json(habits)
   } catch (error) {
    console.log(error)
   }
}


export async function POST (request) {
   try {
     connectDB()
    const data = await request.json()
    const createHabit =  new Habit(data)
    const savedHabit = await createHabit.save();
    return NextResponse.json(savedHabit)

   } catch (error) {
    console.log(error)
    return NextResponse.json({ message: 'error', status: 404})
   }
}