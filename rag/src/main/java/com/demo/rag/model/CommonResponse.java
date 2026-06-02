package com.demo.rag.model;


import com.demo.rag.enumerator.ApiResponseStatus;
import lombok.*;

@Data
@RequiredArgsConstructor
@Builder
@AllArgsConstructor
public class CommonResponse {
    private ApiResponseStatus apiResponse;
    private Object data;
    private String message;
    private int code;
}
