package com.lingo.service;

import com.lingo.config.JwtService;
import com.lingo.dto.Dto;
import com.lingo.repo.UserRepository;
import com.lingo.repo.UserRepository.UserRow;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthService(UserRepository users, PasswordEncoder encoder, JwtService jwt) {
        this.users = users;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    public Dto.AuthResponse register(Dto.RegisterRequest request) {
        String email = normalizeEmail(request.email());
        try {
            UserRow user = users.create(email, encoder.encode(request.password()), request.displayName().trim());
            return response(user);
        } catch (DuplicateKeyException e) {
            throw new EmailAlreadyRegisteredException();
        }
    }

    public Dto.AuthResponse login(Dto.LoginRequest request) {
        UserRow user = users.findByEmail(normalizeEmail(request.email()))
                .filter(row -> encoder.matches(request.password(), row.passwordHash()))
                .orElseThrow(AuthenticationFailedException::new);
        return response(user);
    }

    private String normalizeEmail(String email) { return email.trim().toLowerCase(); }
    private Dto.AuthResponse response(UserRow user) {
        return new Dto.AuthResponse(user.id(), jwt.issue(user.id(), user.email(), user.role()),
                user.email(), user.displayName(), user.role());
    }

    public static class EmailAlreadyRegisteredException extends RuntimeException {}
    public static class AuthenticationFailedException extends RuntimeException {}
}
