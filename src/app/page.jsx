import Complete from '../components/Complete';
import { connectDB } from '../utils/db';
import Habit from '../models/Habit';
import HabitCard from '../components/HabitCard';
import NewHabitBtn from '../components/NewHabit-btn';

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
    <NewHabitBtn />
     <Complete />
    {
      habits.map(habit => (
       <HabitCard  key={habit} habit={habit}/>
      ))
    }
   
   </div>
  );
}
