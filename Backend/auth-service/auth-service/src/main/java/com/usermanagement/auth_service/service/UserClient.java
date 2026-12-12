
package com.usermanagement.auth_service.service;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import com.usermanagement.auth_service.dto.UserResponse;

@Component
public class UserClient {

    private final RestTemplate restTemplate;

    public UserClient(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public UserResponse getUserByUsername(String username) {

        String url = "http://localhost:8014/api/users/internal/" + username;

        return restTemplate.getForObject(
                url,
                UserResponse.class
        );
    }
}
