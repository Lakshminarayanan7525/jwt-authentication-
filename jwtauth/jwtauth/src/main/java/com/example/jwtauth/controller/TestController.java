package com.example.jwtauth.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin; // 🔥 Add this import
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "*", maxAge = 3600) // 🔥 ADD THIS LINE RIGHT HERE
@RestController
@RequestMapping("/api/test")
public class TestController {

    // 1. Anyone can access this, no JWT token required at all
    @GetMapping("/all")
    public String allAccess() {
        return "Public Content accessible by anyone.";
    }

    // 2. Requires either USER, MODERATOR, or ADMIN authority
    @GetMapping("/user")
    @PreAuthorize("hasRole('USER') or hasRole('MODERATOR') or hasRole('ADMIN')")
    public String userAccess() {
        return "User Dashboard Content - Valid JWT Verified.";
    }

    // 3. Middle tier management level access
    @GetMapping("/mod")
    @PreAuthorize("hasRole('MODERATOR')")
    public String moderatorAccess() {
        return "Moderator Control Screen - Management Authentication Verified.";
    }

    // 4. Fully restricted top-tier master access
    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public String adminAccess() {
        return "Admin Control Panel Content - Elevated Authorization Verified.";
    }
}