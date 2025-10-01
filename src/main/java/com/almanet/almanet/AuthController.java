package com.almanet.almanet.controller;

import com.almanet.almanet.entity.User;
import com.almanet.almanet.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*") // allow frontend
public class AuthController {

    private final UserService service;

    public AuthController(UserService service) {
        this.service = service;
    }

    @PostMapping("/login")
    public String login(@RequestBody Map<String, String> loginData) {
        String username = loginData.get("username");
        String password = loginData.get("password");

        Optional<User> user = service.validateUser(username, password);
        if (user.isPresent()) {
            return "SUCCESS:" + user.get().getRole();
        }
        return "FAIL";
    }
}
