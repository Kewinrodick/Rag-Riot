package com.demo.rag.controller;

import com.demo.rag.enumerator.ApiResponseStatus;
import com.demo.rag.model.CommonResponse;
import com.demo.rag.model.UserRequestDto;
import com.demo.rag.service.UserService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;

    @PostMapping("/signup")
    public ResponseEntity<CommonResponse> registerUser(@RequestBody UserRequestDto userRequestDto) {
        CommonResponse commonResponse = userService.register(userRequestDto);

        return ResponseEntity.status(HttpStatus.CREATED).body(commonResponse);
    }

    @PostMapping("/login")
    public ResponseEntity<CommonResponse> loginUser(@RequestBody UserRequestDto userRequestDto) {
        CommonResponse commonResponse = userService.login(userRequestDto);
        String jwt = (String) commonResponse.getData();
        System.out.println(jwt);
        ResponseCookie cookie = ResponseCookie.from("jwt", jwt)
                .httpOnly(true)
                .secure(false) // true in production
                .path("/")
                .maxAge(Duration.ofDays(1))
                .sameSite("Lax")
                .build();

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(commonResponse);
    }

    @PostMapping("/logout")
    public ResponseEntity<CommonResponse> logoutUser() {
        // 1. Invalidate cookie by setting maxAge to 0
        ResponseCookie cookie = ResponseCookie.from("jwt", "")
                .maxAge(0)
                .httpOnly(true)
                .secure(true)
                .path("/")
                .build();

        return ResponseEntity.noContent()
                .header(HttpHeaders.SET_COOKIE, cookie.toString()).build();
    }

    @GetMapping("/me")
    public ResponseEntity<CommonResponse> getCurrentUser(
            Authentication authentication) {
        CommonResponse response = userService.findMe(authentication);
        return ResponseEntity.status(response.getCode()).body(response);
    }
}
