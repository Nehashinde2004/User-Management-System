
package com.usermanagement.auth_service.dto;

import java.time.LocalDate;

public class ProfileResponse {

    private String username;
    private String firstName;
    private String lastName;
    private LocalDate dob;
    private String phoneNumber;
    private String addressLine1;
    private String addressLine2;
    private String addressLine3;
    private String postalCode;

    public ProfileResponse(
            String username,
            String firstName,
            String lastName,
            LocalDate dob,
            String phoneNumber,
            String addressLine1,
            String addressLine2,
            String addressLine3,
            String postalCode) {

        this.username = username;
        this.firstName = firstName;
        this.lastName = lastName;
        this.dob = dob;
        this.phoneNumber = phoneNumber;
        this.addressLine1 = addressLine1;
        this.addressLine2 = addressLine2;
        this.addressLine3 = addressLine3;
        this.postalCode = postalCode;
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

    public LocalDate getDob() {
        return dob;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public String getAddressLine1() {
        return addressLine1;
    }

    public String getAddressLine2() {
        return addressLine2;
    }

    public String getAddressLine3() {
        return addressLine3;
    }

    public String getPostalCode() {
        return postalCode;
    }
}
