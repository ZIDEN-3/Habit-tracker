import { connect } from "mongoose";

export async function connectDB() {
    try {
        const db = await connect('mongodb://localhost/habit-tracker-db')
        console.log(db, '>>>DB is connected')
    } catch (error) {
        console.log(error)
    }
}