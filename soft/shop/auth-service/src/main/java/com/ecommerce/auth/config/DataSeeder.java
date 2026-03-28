package com.ecommerce.auth.config;

import com.ecommerce.auth.model.User;
import com.ecommerce.auth.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepo;
    private final PasswordEncoder encoder;

    public DataSeeder(UserRepository userRepo, PasswordEncoder encoder) {
        this.userRepo = userRepo; this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        User admin = new User();
        admin.setEmail("admin@shop.com");
        admin.setPassword(encoder.encode("admin123"));
        admin.setFirstName("Admin");
        admin.setLastName("User");
        admin.setPhone("+380501234567");
        admin.setRole(User.Role.ADMIN);
        userRepo.save(admin);

        User user = new User();
        user.setEmail("user@shop.com");
        user.setPassword(encoder.encode("user123"));
        user.setFirstName("Іван");
        user.setLastName("Петренко");
        user.setPhone("+380667654321");
        user.setAddress("вул. Хрещатик 1");
        user.setCity("Київ");
        user.setCountry("Україна");
        user.setRole(User.Role.USER);
        userRepo.save(user);
    }
}
