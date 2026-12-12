
package com.usermanagement.auth_service.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import com.usermanagement.auth_service.dto.UserResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.core.Authentication;
import com.usermanagement.auth_service.dto.ProfileResponse;

import com.usermanagement.auth_service.dto.LoginRequest;
import com.usermanagement.auth_service.dto.LoginResponse;
import com.usermanagement.auth_service.service.AuthService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @RequestBody LoginRequest request) {

        LoginResponse response = authService.login(request);

        return ResponseEntity.ok(response);
    }
    @GetMapping("/me")
    public ResponseEntity<ProfileResponse> getCurrentUser(
            Authentication authentication) {

        String username = authentication.getName();

        ProfileResponse response = authService.getCurrentUser(username);

        return ResponseEntity.ok(response);
    }
}
