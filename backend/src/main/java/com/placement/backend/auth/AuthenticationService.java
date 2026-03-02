package com.placement.backend.auth;

import com.placement.backend.config.JwtService;
import com.placement.backend.domain.Role;
import com.placement.backend.domain.User;
import com.placement.backend.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Objects;

@Service
public class AuthenticationService {

        private final UserRepository repository;
        private final PasswordEncoder passwordEncoder;
        private final JwtService jwtService;
        private final AuthenticationManager authenticationManager;
        private final com.placement.backend.service.EmailService emailService;

        public AuthenticationService(UserRepository repository, PasswordEncoder passwordEncoder, JwtService jwtService,
                        AuthenticationManager authenticationManager,
                        com.placement.backend.service.EmailService emailService) {
                this.repository = repository;
                this.passwordEncoder = passwordEncoder;
                this.jwtService = jwtService;
                this.authenticationManager = authenticationManager;
                this.emailService = emailService;
        }

        public AuthenticationResponse register(RegisterRequest request) {
                Objects.requireNonNull(request);
                var user = User.builder()
                                .name(request.getName())
                                .email(request.getEmail())
                                .password(passwordEncoder.encode(request.getPassword()))
                                .role(request.getRole() != null ? request.getRole() : Role.STUDENT)
                                .build();
                Objects.requireNonNull(user);
                try {
                        repository.save(user);
                        emailService.sendWelcomeEmail(user.getEmail(), user.getName());
                } catch (org.springframework.dao.DataIntegrityViolationException e) {
                        throw new RuntimeException("User with this email already exists");
                }
                Objects.requireNonNull(user);
                var jwtToken = jwtService.generateToken(Map.of("role", user.getRole()), user);
                return AuthenticationResponse.builder()
                                .token(jwtToken)
                                .build();
        }

        public AuthenticationResponse authenticate(AuthenticationRequest request) {
                Objects.requireNonNull(request);
                authenticationManager.authenticate(
                                new UsernamePasswordAuthenticationToken(
                                                request.getEmail(),
                                                request.getPassword()));
                var user = repository.findByEmail(request.getEmail())
                                .orElseThrow();
                Objects.requireNonNull(user);
                var jwtToken = jwtService.generateToken(Map.of("role", user.getRole()), user);
                return AuthenticationResponse.builder()
                                .token(jwtToken)
                                .build();
        }
}
