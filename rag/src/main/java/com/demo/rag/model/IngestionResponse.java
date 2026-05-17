package com.demo.rag.model;

public class IngestionResponse {
    private String docId;

    public IngestionResponse(String docId) {
        this.docId = docId;
    }

    public String getDocId() {
        return docId;
    }

    public void setDocId(String docId) {
        this.docId = docId;
    }
}
