import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";


import AddHabit from "./Pages/AddHabit";
import HabitList from "./Pages/HabitList";
import UpdateHabit from "./Pages/UpdateHabit";
import DeleteHabit from "./Pages/DeleteHabit";
import Welcome from "./Pages/Welcome";

function App(){

  return(

    <div>

      <Navbar/>

      <Routes>

        <Route path="/" element={<Welcome />}/>


        <Route path="/add" element={<AddHabit />} />

        <Route path="/list" element={<HabitList />} />

        <Route path="/update" element={<UpdateHabit />} />

        <Route path="/delete" element={<DeleteHabit />} />

       

      </Routes>

    </div>

  )
}

export default App;