package com.example.HabitTracker.Controller;

import com.example.HabitTracker.Model.Habit;
import com.example.HabitTracker.Service.HabitService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("http://localhost:5173/")
public class HabitController {
    @Autowired
    private HabitService Service;
    @PostMapping("/habits")
    public Habit addhabit(@RequestBody Habit habit){
        return Service.addhabit(habit);
    }
    @GetMapping("/habits")
    public List<Habit> getAllhabit(){
        return Service.getAllhabit();
    }
    @GetMapping("habits/{id}")
    public Habit gethabitbyid(@PathVariable int id){
        return Service.getHabitByID(id);
    }
    @PutMapping("habits/{id}")
    public Habit updateHabit(@PathVariable int id,@RequestBody Habit habit){
        return Service.updateHabit(id,habit);
    }
    @DeleteMapping("habits/{id}")
    public void Deletehabit(@PathVariable int id){
        Service.deleteHabit(id);
    }



}
