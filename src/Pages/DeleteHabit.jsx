import React, { useState } from "react";
import { deletehabit } from "../Services/HabitService";

function DeleteHabit(){

    const [id, setId] = useState("");

    const handleDelete = (e) => {
        e.preventDefault();

        deletehabit(id).then(()=>{
            alert("Habit Deleted Successfully");
        });
    };

    return(
        <div>

            <h2>Delete Habit</h2>

            <form onSubmit={handleDelete}>

                <label>Enter Habit ID</label>

                <input
                type="text"
                value={id}
                placeholder="Enter ID"
                onChange={(e)=>setId(e.target.value)}
                />

                <button type="submit">Delete</button>

            </form>

        </div>
    )
}

export default DeleteHabit;