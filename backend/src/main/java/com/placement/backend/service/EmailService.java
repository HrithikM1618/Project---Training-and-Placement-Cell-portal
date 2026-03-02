package com.placement.backend.service;

import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.scheduling.annotation.Async;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import java.util.Objects;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Autowired
    private TemplateEngine templateEngine;

    @Value("${spring.mail.username}")
    private String fromEmail;

    // ─── Application Status Update ──────────────────────────────────────────────
    @Async
    public void sendApplicationUpdate(String toEmail, String studentName, String jobTitle,
            String status) {
        try {
            Context ctx = new Context();
            ctx.setVariable("studentName", studentName);
            ctx.setVariable("jobTitle", jobTitle);
            ctx.setVariable("status", status);
            ctx.setVariable("statusDisplay", status.replace("_", " "));
            ctx.setVariable("companyName", "");
            String html = templateEngine.process("email/application-status", ctx);
            sendHtml(toEmail, "Application Status Update: " + jobTitle, html);
        } catch (Exception e) {
            System.err.println("Failed to send status email: " + e.getMessage());
        }
    }

    // ─── Welcome Email ───────────────────────────────────────────────────────────
    @Async
    public void sendWelcomeEmail(String toEmail, String name, String role) {
        try {
            Context ctx = new Context();
            ctx.setVariable("name", name);
            ctx.setVariable("role", role);
            String html = templateEngine.process("email/welcome", ctx);
            sendHtml(toEmail, "Welcome to the Placement Cell Portal!", html);
        } catch (Exception e) {
            System.err.println("Failed to send welcome email: " + e.getMessage());
        }
    }

    // Backward-compat overload (no role)
    public void sendWelcomeEmail(String toEmail, String name) {
        sendWelcomeEmail(toEmail, name, "STUDENT");
    }

    // ─── Password Reset ──────────────────────────────────────────────────────────
    @Async
    public void sendPasswordReset(String toEmail, String name, String resetLink) {
        try {
            Context ctx = new Context();
            ctx.setVariable("name", name);
            ctx.setVariable("resetLink", resetLink);
            String html = templateEngine.process("email/password-reset", ctx);
            sendHtml(toEmail, "Reset Your Placement Portal Password", html);
        } catch (Exception e) {
            System.err.println("Failed to send password reset email: " + e.getMessage());
        }
    }

    // ─── Helper ─────────────────────────────────────────────────────────────────
    private void sendHtml(String to, String subject, String htmlBody) throws Exception {
        Objects.requireNonNull(to);
        MimeMessage msg = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(msg, true, "UTF-8");
        Objects.requireNonNull(fromEmail);
        helper.setFrom(fromEmail);
        helper.setTo(to);
        Objects.requireNonNull(subject);
        helper.setSubject(subject);
        Objects.requireNonNull(htmlBody);
        helper.setText(htmlBody, true);
        mailSender.send(msg);
    }
}
