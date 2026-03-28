package com.ecommerce.auth.service;

import com.ecommerce.auth.dto.AuthDtos.*;
import com.ecommerce.auth.model.User;
import com.ecommerce.auth.repository.UserRepository;
import com.ecommerce.auth.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    private final UserRepository userRepo;
    private final JwtService jwt;
    private final PasswordEncoder encoder;

    public AuthService(UserRepository userRepo, JwtService jwt, PasswordEncoder encoder) {
        this.userRepo = userRepo; this.jwt = jwt; this.encoder = encoder;
    }

    public AuthResponse register(RegisterRequest req) {
        if (userRepo.existsByEmail(req.getEmail()))
            throw new RuntimeException("Email вже зареєстрований");
        User u = new User();
        u.setEmail(req.getEmail());
        u.setPassword(encoder.encode(req.getPassword()));
        u.setFirstName(req.getFirstName());
        u.setLastName(req.getLastName());
        u.setPhone(req.getPhone());
        u.setRole(User.Role.USER);
        User saved = userRepo.save(u);
        String token = jwt.generate(saved.getEmail(), saved.getId(), saved.getRole().name());
        return new AuthResponse(token, saved.getId(), saved.getEmail(),
                saved.getFirstName(), saved.getLastName(), saved.getRole().name());
    }

    public AuthResponse login(LoginRequest req) {
        User u = userRepo.findByEmail(req.getEmail())
                .orElseThrow(() -> new RuntimeException("Невірний email або пароль"));
        if (!encoder.matches(req.getPassword(), u.getPassword()))
            throw new RuntimeException("Невірний email або пароль");
        String token = jwt.generate(u.getEmail(), u.getId(), u.getRole().name());
        return new AuthResponse(token, u.getId(), u.getEmail(),
                u.getFirstName(), u.getLastName(), u.getRole().name());
    }

    public Optional<UserProfileDto> getProfile(Long id) {
        return userRepo.findById(id).map(UserProfileDto::from);
    }

    public UserProfileDto updateProfile(Long id, UpdateProfileRequest req) {
        User u = userRepo.findById(id).orElseThrow(() -> new RuntimeException("Користувача не знайдено"));
        if (req.getFirstName() != null) u.setFirstName(req.getFirstName());
        if (req.getLastName() != null) u.setLastName(req.getLastName());
        if (req.getPhone() != null) u.setPhone(req.getPhone());
        if (req.getAddress() != null) u.setAddress(req.getAddress());
        if (req.getCity() != null) u.setCity(req.getCity());
        if (req.getCountry() != null) u.setCountry(req.getCountry());
        return UserProfileDto.from(userRepo.save(u));
    }

    public boolean validate(String token) { return jwt.isValid(token); }
    public Long getUserId(String token) { return jwt.getUserId(token); }
}
