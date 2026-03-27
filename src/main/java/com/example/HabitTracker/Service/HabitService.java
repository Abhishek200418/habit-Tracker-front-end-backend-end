package com.example.HabitTracker.Service;

import com.example.HabitTracker.Model.Habit;
import com.example.HabitTracker.Repository.Habitrepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HabitService {
    @Autowired
    private Habitrepo repo;


    public Habit addhabit(Habit habit){
        return repo.save(habit);
    }
    public List<Habit> getAllhabit(){
        return repo.findAll();
    }
    public Habit getHabitByID(int id){
        return repo.findById(id).orElse(null);
    }
    public Habit updateHabit(int id,Habit updatehabit){
        Habit habit=repo.findById(id).orElse(null);
        if(habit!=null){
            habit.setHabitname(updatehabit.getHabitname());
            habit.setDate(updatehabit.getDate());
            habit.setStatus(updatehabit.getStatus());
            return repo.save(habit);
        }
        return null;
    }

    public void deleteHabit(int id){
        repo.deleteById(id);
    }
}
