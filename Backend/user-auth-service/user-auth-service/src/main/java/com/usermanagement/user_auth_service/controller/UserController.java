
package com.usermanagement.user_auth_service.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.usermanagement.user_auth_service.dto.Userdto;
import com.usermanagement.user_auth_service.entity.User;
import com.usermanagement.user_auth_service.service.Userservice;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/users")
public class UserController {

	private final Userservice userService;

	public UserController(Userservice userService) {
		this.userService = userService;
	}

	@PostMapping("/register")
	public ResponseEntity<String> registerUser(@Valid @RequestBody Userdto dto) {

		userService.registerUser(dto);

		return ResponseEntity.status(HttpStatus.CREATED).body("User registered successfully!");
	}

	@GetMapping("/internal/{username}")
	public ResponseEntity<User> getUserByUsername(@PathVariable String username) {

		User user = userService.getUserByUsername(username);

		return ResponseEntity.ok(user);
	}

}
