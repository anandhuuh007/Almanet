package com.almanet.almanet.repository;

import com.almanet.almanet.entity.Alumini;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AluminiRepository extends JpaRepository<Alumini, Integer> {
    // All basic CRUD methods are included automatically
}
