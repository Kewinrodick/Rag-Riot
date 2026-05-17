package com.demo.rag.model;

public class QueryRequest {
    private String question;
    private String docId;

    public QueryRequest(String question, String docId) {
        this.question = question;
        this.docId = docId;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getDocId() {
        return docId;
    }

    public void setDocId(String docId) {
        this.docId = docId;
    }
}
