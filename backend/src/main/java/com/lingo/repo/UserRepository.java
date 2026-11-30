package com.lingo.repo;

import java.util.Optional;
import java.util.UUID;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

@Repository
public class UserRepository {
    public record UserRow(UUID id, String email, String passwordHash, String displayName, String role) {}

    private final JdbcClient db;

    public UserRepository(JdbcClient db) {
        this.db = db;
    }

    public UserRow create(String email, String passwordHash, String displayName) {
        UUID id = UUID.randomUUID();
        db.sql("INSERT INTO users(id, email, password_hash, display_name) VALUES (:id, :e, :p, :n)")
                .param("id", id).param("e", email).param("p", passwordHash).param("n", displayName)
                .update();
        return new UserRow(id, email, passwordHash, displayName, "LEARNER");
    }

    public Optional<UserRow> findByEmail(String email) {
        return db.sql("SELECT id, email, password_hash, display_name, role FROM users WHERE email = :e")
                .param("e", email)
                .query((rs, n) -> new UserRow(rs.getObject("id", UUID.class), rs.getString("email"), rs.getString("password_hash"),
                        rs.getString("display_name"), rs.getString("role")))
                .optional();
    }
}
