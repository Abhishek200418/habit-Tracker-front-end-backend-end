import React, { useState } from "react";
import { gethabitbyid } from "../Services/HabitService";

function GetHabitByID(){

    const [id, setId] = useState("");
    const [habit, setHabit] = useState(null);

    const handleSearch = () => {
        gethabitbyid(id).then((res) => {
            setHabit(res.data);
        });
    };

    return (
        <div>

            <label>Enter the ID</label>

            <input
                type="text"
                value={id}
                placeholder="Enter the id"
                onChange={(e)=>setId(e.target.value)}
            />

            <button onClick={handleSearch}>Search</button>

            {habit && (
                <div>
                    <h3>Habit Details</h3>
                    <p>ID: {habit.id}</p>
                    <p>Habit Name: {habit.habitname}</p>
                    <p>Date: {habit.date}</p>
                    <p>Status: {habit.Status}</p>
                </div>
            )}

        </div>
    )
}

export default GetHabitByID;