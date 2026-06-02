package com.demo.rag.exceptions;

import com.demo.rag.enumerator.ApiResponseStatus;
import com.demo.rag.model.CommonResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(UserNotFoundException.class)
    public ResponseEntity<CommonResponse> handleUserNotFoundException(UserNotFoundException e) {
        CommonResponse response = CommonResponse.builder()
                    .apiResponse(ApiResponseStatus.FAILURE)
                    .code(404)
                    .message(e.getMessage())
                    .build();
        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }
    @ExceptionHandler(EmailAlreadyExistsException.class)
    public ResponseEntity<CommonResponse> handleEmailAlreadyExistsException(EmailAlreadyExistsException  e) {
        CommonResponse response = CommonResponse.builder()
                .apiResponse(ApiResponseStatus.FAILURE)
                .code(400)
                .message(e.getMessage())
                .build();
        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }
    @ExceptionHandler(PasswordMismatchException.class)
    public ResponseEntity<CommonResponse> handlePasswordMismatchException(PasswordMismatchException  e) {
        CommonResponse response = CommonResponse.builder()
                .apiResponse(ApiResponseStatus.FAILURE)
                .code(400)
                .message(e.getMessage())
                .build();
        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }
    @ExceptionHandler(IngestionFailedException.class)
    public ResponseEntity<CommonResponse> handleIngestionFailedException(IngestionFailedException  e) {
        CommonResponse response = CommonResponse.builder()
                .apiResponse(ApiResponseStatus.FAILURE)
                .code(400)
                .message(e.getMessage())
                .build();
        return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
    }
    @ExceptionHandler(Exception.class)
    public ResponseEntity<CommonResponse> handleGlobalException(Exception e) {
        CommonResponse response = CommonResponse.builder()
                .apiResponse(ApiResponseStatus.FAILURE)
                .code(500)
                .message(e.getMessage())
                .build();
        return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
