package com.ecommerce.auth.dto;

public class AuthDtos {

    public static class RegisterRequest {
        private String email, password, firstName, lastName, phone;
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getFirstName() { return firstName; }
        public void setFirstName(String firstName) { this.firstName = firstName; }
        public String getLastName() { return lastName; }
        public void setLastName(String lastName) { this.lastName = lastName; }
        public String getPhone() { return phone; }
        public void setPhone(String phone) { this.phone = phone; }
    }

    public static class LoginRequest {
        private String email, password;
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class AuthResponse {
        private String token;
        private Long userId;
        private String email, firstName, lastName, role;

        public AuthResponse(String token, Long userId, String email,
                            String firstName, String lastName, String role) {
            this.token = token; this.userId = userId; this.email = email;
            this.firstName = firstName; this.lastName = lastName; this.role = role;
        }
        public String getToken() { return token; }
        public Long getUserId() { return userId; }
        public String getEmail() { return email; }
        public String getFirstName() { return firstName; }
        public String getLastName() { return lastName; }
        public String getRole() { return role; }
    }

    public static class UserProfileDto {
        private Long id;
        private String email, firstName, lastName, phone, address, city, country, role;

        public static UserProfileDto from(com.ecommerce.auth.model.User u) {
            UserProfileDto d = new UserProfileDto();
            d.id = u.getId(); d.email = u.getEmail();
            d.firstName = u.getFirstName(); d.lastName = u.getLastName();
            d.phone = u.getPhone(); d.address = u.getAddress();
            d.city = u.getCity(); d.country = u.getCountry();
            d.role = u.getRole().name();
            return d;
        }

        public Long getId() { return id; }
        public String getEmail() { return email; }
        public String getFirstName() { return firstName; }
        public void setFirstName(String v) { this.firstName = v; }
        public String getLastName() { return lastName; }
        public void setLastName(String v) { this.lastName = v; }
        public String getPhone() { return phone; }
        public void setPhone(String v) { this.phone = v; }
        public String getAddress() { return address; }
        public void setAddress(String v) { this.address = v; }
        public String getCity() { return city; }
        public void setCity(String v) { this.city = v; }
        public String getCountry() { return country; }
        public void setCountry(String v) { this.country = v; }
        public String getRole() { return role; }
    }

    public static class UpdateProfileRequest {
        private String firstName, lastName, phone, address, city, country;
        public String getFirstName() { return firstName; }
        public void setFirstName(String v) { this.firstName = v; }
        public String getLastName() { return lastName; }
        public void setLastName(String v) { this.lastName = v; }
        public String getPhone() { return phone; }
        public void setPhone(String v) { this.phone = v; }
        public String getAddress() { return address; }
        public void setAddress(String v) { this.address = v; }
        public String getCity() { return city; }
        public void setCity(String v) { this.city = v; }
        public String getCountry() { return country; }
        public void setCountry(String v) { this.country = v; }
    }
}
