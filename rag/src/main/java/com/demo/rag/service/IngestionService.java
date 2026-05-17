package com.demo.rag.service;

import com.demo.rag.model.IngestionResponse;
import org.springframework.ai.document.Document;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.reader.tika.TikaDocumentReader;
import org.springframework.ai.transformer.splitter.TextSplitter;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Component
public class IngestionService {

    private static final Logger log = LoggerFactory.getLogger(IngestionService.class);
    private final VectorStore vectorStore;

//    @Value("classpath:/docs/ai_research.pdf")
//    private Resource aiResearchPDF;

    public IngestionService(VectorStore vectorStore) {
        this.vectorStore = vectorStore;
    }

    public IngestionResponse ingest(MultipartFile file) {
        try {

            // 1. Read PDF
            Resource resource = file.getResource();
            TikaDocumentReader pdfReader = new TikaDocumentReader(resource);

            List<Document> documents = pdfReader.read();
            log.info("Documents loaded: {}", documents.size());


            // 2. Split into chunks
            TextSplitter splitter = new TokenTextSplitter(
                    300,   // chunk size
                    50,    // overlap
                    10,    // min chunk size (safe default)
                    1000,  // max chunk size (upper bound)
                    true   // keep separators
            );
            List<Document> chunks = splitter.apply(documents);

            log.info("Chunks created: {}", chunks.size());

            // 2. Add metadata
            String docId = UUID.randomUUID().toString();
            for (Document chunk : chunks) {
                chunk.getMetadata().put("docId", docId);
                chunk.getMetadata().put("fileName", file.getOriginalFilename());
            }

            // 4. Store embeddings
            vectorStore.add(chunks);

            log.info("✅ VectorStore loaded with data");

            return new IngestionResponse(docId);
        } catch (Exception e) {
            throw new RuntimeException("Ingestion failed", e);
        }
    }
}