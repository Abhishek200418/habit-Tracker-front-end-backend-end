package com.example.HabitTracker.Repository;

import com.example.HabitTracker.Model.Habit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface Habitrepo extends JpaRepository<Habit,Integer> {
}
