import React, { useState } from "react";
import { addhabit } from "../Services/HabitService";

function AddHabit(){

    const [habitname, setHabitname] = useState("");
    const [date, setDate] = useState("");
    const [Status, setStatus] = useState("");

    const handsubmit = (e) => {
        e.preventDefault();

        const habit = {
            habitname,
            date,
            Status
        };

        addhabit(habit).then(() => {
            alert("Habit added successfully");
        });
    };

    return (
        <div>
            <h1>Add Habit</h1>

            <form onSubmit={handsubmit}>

                <div>
                    <label>Habit Name</label>
                    <input
                        type="text"
                        value={habitname}
                        placeholder="Enter the habit name"
                        onChange={(e)=>setHabitname(e.target.value)}
                    />
                </div>

                <div>
                    <label>Date</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e)=>setDate(e.target.value)}
                    />
                </div>

                <div>
                    <label>Status</label>
                    <input
                        type="text"
                        value={Status}
                        placeholder="Enter the status"
                        onChange={(e)=>setStatus(e.target.value)}
                    />
                </div>

                <button type="submit">Add Habit</button>

            </form>
        </div>
    )
}

export default AddHabit;