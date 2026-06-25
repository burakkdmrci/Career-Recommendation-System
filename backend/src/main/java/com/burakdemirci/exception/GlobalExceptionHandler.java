package com.burakdemirci.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MlServiceException.class)
    public ResponseEntity<Map<String, String>> handleMlServiceException(MlServiceException ex) {
        return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(Map.of(
                        "message", ex.getMessage(),
                        "error", "ML_SERVICE_ERROR"
                ));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, String>> handleGenericException(Exception ex) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of(
                        "message", "Beklenmeyen bir hata oluştu.",
                        "error", ex.getMessage() != null ? ex.getMessage() : "UNKNOWN_ERROR"
                ));
    }
}