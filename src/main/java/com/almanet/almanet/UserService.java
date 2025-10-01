package com.almanet.almanet.service;

import com.almanet.almanet.entity.User;
import com.almanet.almanet.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    private final UserRepository repo;

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

 public Optional<User> validateUser(String username, String password) {
    return repo.findByUsername(username)
               .filter(user -> user.getPassword().equals(password)); // plain text comparison
}

    }

