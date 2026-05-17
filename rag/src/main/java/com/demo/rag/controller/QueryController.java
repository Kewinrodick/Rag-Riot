package com.demo.rag.controller;

import com.demo.rag.model.IngestionResponse;
import com.demo.rag.model.QueryRequest;
import com.demo.rag.model.QueryResponse;
import com.demo.rag.service.IngestionService;
import com.demo.rag.service.QueryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@RestController
@RequestMapping("/api")
public class QueryController {

    private final QueryService queryService;
    private final IngestionService ingestionService;

    public QueryController(QueryService queryService, IngestionService ingestionService) {
        this.queryService = queryService;
        this.ingestionService = ingestionService;
    }

    @PostMapping("/upload")
    public ResponseEntity<IngestionResponse> upload(@RequestParam("file") MultipartFile file) {
       IngestionResponse res = ingestionService.ingest(file);
       return ResponseEntity.ok( res);
    }
    @PostMapping("/ask")
    public ResponseEntity<QueryResponse> ask(@RequestBody QueryRequest q) {
        QueryResponse res = queryService.ask(q);
        return ResponseEntity.ok(res);
    }
}
