
package com.usermanagement.user_auth_service.entity;

import java.time.LocalDate;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;

@Entity
@Table(name = "users")
public class User {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@NotBlank(message = "Username is required")
	@Column(unique = true, nullable = false)
	private String username;

	@NotBlank(message = "Password is required")
	@Column(nullable = false)
	private String password;

	@NotBlank(message = "First name is required")
	@Pattern(regexp = "^[a-zA-Z ]+$", message = "First name should contain only letters")
	private String firstName;

	@NotBlank(message = "Last name is required")
	@Pattern(regexp = "^[a-zA-Z ]+$", message = "Last name should contain only letters")
	private String lastName;

	@NotNull(message = "Date of birth is required")
	private LocalDate dob;

	@NotBlank(message = "Address is required")
	private String addressLine1;

	private String addressLine2;

	@NotBlank(message = "Address is required")
	private String addressLine3;

	@NotBlank(message = "Postal code is required")
	@Pattern(regexp = "^[0-9]{6}$", message = "Postal code must contain 6 digits")
	private String postalCode;

	@NotBlank(message = "Phone number is required")
	@Pattern(regexp = "^[0-9]{10}$", message = "Phone number must contain 10 digits")
	private String phoneNumber;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getUsername() {
		return username;
	}

	public void setUsername(String username) {
		this.username = username;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getFirstName() {
		return firstName;
	}

	public void setFirstName(String firstName) {
		this.firstName = firstName;
	}

	public String getLastName() {
		return lastName;
	}

	public void setLastName(String lastName) {
		this.lastName = lastName;
	}

	public LocalDate getDob() {
		return dob;
	}

	public void setDob(LocalDate dob) {
		this.dob = dob;
	}

	public String getAddressLine1() {
		return addressLine1;
	}

	public void setAddressLine1(String addressLine1) {
		this.addressLine1 = addressLine1;
	}

	public String getAddressLine2() {
		return addressLine2;
	}

	public void setAddressLine2(String addressLine2) {
		this.addressLine2 = addressLine2;
	}

	public String getAddressLine3() {
		return addressLine3;
	}

	public void setAddressLine3(String addressLine3) {
		this.addressLine3 = addressLine3;
	}

	public String getPostalCode() {
		return postalCode;
	}

	public void setPostalCode(String postalCode) {
		this.postalCode = postalCode;
	}

	public String getPhoneNumber() {
		return phoneNumber;
	}

	public void setPhoneNumber(String phoneNumber) {
		this.phoneNumber = phoneNumber;
	}
}
