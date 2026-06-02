package com.demo.rag.exceptions;

public class IngestionFailedException extends RuntimeException {
    public IngestionFailedException(String message) {
        super(message);
    }
}
