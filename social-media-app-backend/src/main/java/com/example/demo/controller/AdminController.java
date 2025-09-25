package com.example.demo.controller;

import com.example.demo.model.Activity;
import com.example.demo.repository.ActivityRepository;
import com.example.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepo;
    private final ActivityRepository activityRepo;

    @GetMapping("/stats")
    public Map<String, Object> stats() {
        long totalUsers = userRepo.count();

        // Get recent activity (latest 10)
        List<Activity> recentActivity = activityRepo.findAll()
                .stream()
                .sorted((a,b) -> b.getTimestamp().compareTo(a.getTimestamp()))
                .limit(10)
                .toList();

        return Map.of(
                "totalUsers", totalUsers,
                "recentActivity", recentActivity
        );
    }
}
