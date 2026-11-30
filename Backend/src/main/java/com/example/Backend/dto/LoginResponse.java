package com.example.Backend.dto;

public record LoginResponse(String token, Long id, String fullName, String email) {
}