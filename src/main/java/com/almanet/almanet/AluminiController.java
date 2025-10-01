package com.almanet.almanet.controller;

import com.almanet.almanet.entity.Alumini;
import com.almanet.almanet.service.AluminiService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/alumini")
public class AluminiController {

    private final AluminiService service;

    public AluminiController(AluminiService service) {
        this.service = service;
    }

    @GetMapping
    public List<Alumini> getAllAlumini() {
        return service.getAllAlumini();
    }

    @GetMapping("/{id}")
    public Optional<Alumini> getAluminiById(@PathVariable int id) {
        return service.getAluminiById(id);
    }

    @PostMapping
    public Alumini addAlumini(@RequestBody Alumini alumini) {
        return service.addAlumini(alumini);
    }

    @PutMapping("/{id}")
    public Alumini updateAlumini(@PathVariable int id, @RequestBody Alumini alumini) {
        alumini.setId(id); // ensure the ID is correct
        return service.updateAlumini(alumini);
    }

    @DeleteMapping("/{id}")
    public void deleteAlumini(@PathVariable int id) {
        service.deleteAlumini(id);
    }
    
}
