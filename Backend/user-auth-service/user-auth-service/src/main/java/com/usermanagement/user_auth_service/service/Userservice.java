
package com.usermanagement.user_auth_service.service;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.usermanagement.user_auth_service.dto.Userdto;
import com.usermanagement.user_auth_service.entity.User;
import com.usermanagement.user_auth_service.repository.UserRepository;

@Service
public class Userservice {

    private final UserRepository userRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public Userservice(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User registerUser(Userdto dto) {

        if (userRepository.existsByUsername(dto.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        if (userRepository.existsByPhoneNumber(dto.getPhoneNumber())) {
            throw new RuntimeException("Phone number already exists");
        }

        User user = new User();

        user.setUsername(dto.getUsername());

        user.setPassword(
            passwordEncoder.encode(dto.getPassword())
        );

        user.setFirstName(dto.getFirstName());
        user.setLastName(dto.getLastName());
        user.setDob(dto.getDob());
        user.setAddressLine1(dto.getAddressLine1());
        user.setAddressLine2(dto.getAddressLine2());
        user.setAddressLine3(dto.getAddressLine3());
        user.setPostalCode(dto.getPostalCode());
        user.setPhoneNumber(dto.getPhoneNumber());

        return userRepository.save(user);
        
    }

public User getUserByUsername(String username) {

    return userRepository.findByUsername(username)
            .orElseThrow(() ->
                new RuntimeException("User not found"));
}

}
