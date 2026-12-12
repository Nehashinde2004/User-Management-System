
package com.usermanagement.auth_service.dto;

public class LoginResponse {

    private String token;
    private String username;
    private String firstName;
    private String lastName;
    private String message;

    public LoginResponse(String token, String username,
            String firstName, String lastName, String message) {

        this.token = token;
        this.username = username;
        this.firstName = firstName;
        this.lastName = lastName;
        this.message = message;
    }

    public String getToken() {
        return token;
    }

    public String getUsername() {
        return username;
    }

    public String getFirstName() {
        return firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public String getMessage() {
        return message;
    }
}
