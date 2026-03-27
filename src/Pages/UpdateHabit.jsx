import React, { useState } from "react";
import { updatehabit } from "../Services/HabitService";

function UpdateHabit(){

    const [id, setId] = useState("");
    const [habitname, setHabitname] = useState("");
    const [date, setDate] = useState("");
    const [Status, setStatus] = useState("");

    const handleUpdate = (e) => {
        e.preventDefault();

        const habit = {
            habitname,
            date,
            Status
        };

        updatehabit(id, habit).then(()=>{
            alert("Habit Updated Successfully");
        });
    };

    return(
        <div>

            <h2>Update Habit</h2>

            <form onSubmit={handleUpdate}>

                <input
                type="text"
                placeholder="Enter ID"
                value={id}
                onChange={(e)=>setId(e.target.value)}
                />

                <input
                type="text"
                placeholder="Habit Name"
                value={habitname}
                onChange={(e)=>setHabitname(e.target.value)}
                />

                <input
                type="date"
                value={date}
                onChange={(e)=>setDate(e.target.value)}
                />

                <input
                type="text"
                placeholder="Status"
                value={Status}
                onChange={(e)=>setStatus(e.target.value)}
                />

                <button type="submit">Update Habit</button>

            </form>

        </div>
    )
}

export default UpdateHabit;