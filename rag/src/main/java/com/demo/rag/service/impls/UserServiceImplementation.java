package com.demo.rag.service.impls;

import com.demo.rag.entity.User;
import com.demo.rag.enumerator.ApiResponseStatus;
import com.demo.rag.exceptions.EmailAlreadyExistsException;
import com.demo.rag.exceptions.PasswordMismatchException;
import com.demo.rag.exceptions.UserNotFoundException;
import com.demo.rag.model.CommonResponse;
import com.demo.rag.model.UserRequestDto;
import com.demo.rag.model.UserResponseDto;
import com.demo.rag.repository.UserRepository;
import com.demo.rag.security.JwtUtils;
import com.demo.rag.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserServiceImplementation implements UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder bCryptPasswordEncoder;
    private final JwtUtils jwtUtils;

    @Override
    public CommonResponse login(UserRequestDto user) {

        if(!userRepository.existsByEmail(user.getEmail())){
            throw new UserNotFoundException("User not found");
        }

        User existingUser = userRepository.getUserByEmail(user.getEmail());

        if(!bCryptPasswordEncoder.matches(user.getPassword(), existingUser.getPassword())){
            throw new PasswordMismatchException("Password is incorrect");
        }

        String jwt = jwtUtils.generateToken(existingUser.getId());
        System.out.println(jwt);
        return CommonResponse.builder()
                .code(200)
                .apiResponse(ApiResponseStatus.SUCCESS)
                .data(jwt)
                .message("Successfully logged in")
                .build();
    }

    @Override
    public CommonResponse register(UserRequestDto user) {

        if(user.getEmail().isEmpty() || userRepository.existsByEmail(user.getEmail())){
            throw new EmailAlreadyExistsException("Email already registered");
        }

        User newUser = User.builder()
                .email(user.getEmail())
                .username(user.getUsername())
                .password(bCryptPasswordEncoder.encode(user.getPassword()))
                .build();

        userRepository.save(newUser);

        return CommonResponse.builder()
                .apiResponse(ApiResponseStatus.SUCCESS)
                .data(UserResponseDto.builder()
                        .id(newUser.getId())
                        .username(newUser.getUsername())
                        .createdAt(newUser.getCreated_at())
                        .email(newUser.getEmail())
                        .build()
                )
                .code(201)
                .message("User registered successfully")
                .build();
    }

    @Override
    public CommonResponse findMe(Authentication authentication) {

        if (authentication == null) {
            return CommonResponse.builder()
                            .apiResponse(ApiResponseStatus.FAILURE)
                            .code(401)
                            .message("User not authenticated")
                            .build();
        }

        UUID userId = (UUID) authentication.getPrincipal();

        User user = userRepository.findById(userId).orElseThrow(() -> new UserNotFoundException("User not found"));

        return CommonResponse.builder()
                .apiResponse(ApiResponseStatus.SUCCESS)
                .data(UserResponseDto.builder()
                        .email(user.getEmail())
                        .username(user.getUsername())
                        .createdAt(user.getCreated_at())
                        .id(userId)
                        .build()
                )
                .code(200)
                .message("User is found")
                .build();
    }
}
