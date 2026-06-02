package com.demo.rag.service;

import com.demo.rag.model.CommonResponse;
import com.demo.rag.model.UserRequestDto;
import org.springframework.security.core.Authentication;

import java.util.UUID;

public interface UserService {
    CommonResponse login(UserRequestDto user);
    CommonResponse register(UserRequestDto user);

    CommonResponse findMe(Authentication authentication);
}
