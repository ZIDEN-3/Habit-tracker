import { connectDB } from '../utils/db';
import Habit from '../models/Habit';

 const loadHabits = () => {
   connectDB()
   const habit = Habit.find()
   return habit
  }

export default async function Home() {
const habits = await loadHabits()
 console.log(habits)
  return (
   <div>
    {
      habits.map(habit => {
        <div key={habit._id}>
          <h1>{habit.title}</h1>
          <p>{habit.description}</p>
        </div>
      })
    }
   </div>
  );
}
