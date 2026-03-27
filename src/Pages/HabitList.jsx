import React, { useEffect, useState } from "react";
import { getAllHabits } from "../Services/HabitService";
import "../Styles/HabitList.css";

function HabitList() {

  const [habits, setHabits] = useState([]);

  useEffect(() => {
    getAllHabits().then((res) => {
      setHabits(res.data);
    });
  }, []);

  return (
    <div className="habit-container">

      <h1>Habit List</h1>

      {habits.map((habit) => (
        <div key={habit.id} className="habit-card">

          <h3>{habit.habitname}</h3>

          <p><strong>ID:</strong> {habit.id}</p>

          <p><strong>Date:</strong> {habit.date}</p>

          <p><strong>Status:</strong> {habit.Status}</p>

        </div>
      ))}

    </div>
  );
}

export default HabitList;