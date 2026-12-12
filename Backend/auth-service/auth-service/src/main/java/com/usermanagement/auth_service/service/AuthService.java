
package com.usermanagement.auth_service.service;

import com.usermanagement.auth_service.dto.ProfileResponse;
import com.usermanagement.auth_service.dto.LoginRequest;
import com.usermanagement.auth_service.dto.LoginResponse;
import com.usermanagement.auth_service.dto.UserResponse;
import com.usermanagement.auth_service.security.JwtService;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserClient userClient;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserClient userClient, JwtService jwtService) {

        this.userClient = userClient;
        this.jwtService = jwtService;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    // Login
    public LoginResponse login(LoginRequest request) {

        UserResponse user = userClient.getUserByUsername(
                request.getUsername()
        );

        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        if (!passwordMatches) {
            throw new RuntimeException("Invalid username or password");
        }

        String token = jwtService.generateToken(user.getUsername());

        return new LoginResponse(
                token,
                user.getUsername(),
                user.getFirstName(),
                user.getLastName(),
                "Login successful"
        );
    }

    // Fetch Complete User Profile
    public ProfileResponse getCurrentUser(String username) {

        UserResponse user = userClient.getUserByUsername(username);

        return new ProfileResponse(
                user.getUsername(),
                user.getFirstName(),
                user.getLastName(),
                user.getDob(),
                user.getPhoneNumber(),
                user.getAddressLine1(),
                user.getAddressLine2(),
                user.getAddressLine3(),
                user.getPostalCode()
        );
    }
}
