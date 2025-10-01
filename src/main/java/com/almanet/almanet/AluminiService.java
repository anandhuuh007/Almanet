package com.almanet.almanet.service;

import com.almanet.almanet.entity.Alumini;
import com.almanet.almanet.repository.AluminiRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AluminiService {

    private final AluminiRepository repository;

    public AluminiService(AluminiRepository repository) {
        this.repository = repository;
    }

    public List<Alumini> getAllAlumini() {
        return repository.findAll();
    }

    public Optional<Alumini> getAluminiById(int id) {
        return repository.findById(id);
    }

    public Alumini addAlumini(Alumini alumini) {
        return repository.save(alumini);
    }

    public Alumini updateAlumini(Alumini alumini) {
        return repository.save(alumini);
    }

    public void deleteAlumini(int id) {
        repository.deleteById(id);
    }
}
