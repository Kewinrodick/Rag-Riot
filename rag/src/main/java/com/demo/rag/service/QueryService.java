package com.demo.rag.service;

import com.demo.rag.model.QueryRequest;
import com.demo.rag.model.QueryResponse;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class QueryService {

    private final VectorStore vectorStore;
    private final ChatClient chatClient;

    public QueryService(VectorStore vectorStore, ChatClient chatClient) {
        this.vectorStore = vectorStore;
        this.chatClient = chatClient;
    }

    public QueryResponse ask(QueryRequest queryRequest) {

        // 1. Get request data
        String question = queryRequest.getQuestion();
        String docId = queryRequest.getDocId();

        String q = question.toLowerCase();

        // 2. Detect summary-style queries
        boolean isSummaryQuery =
                q.contains("summary") ||
                        q.contains("summarize") ||
                        q.contains("overview") ||
                        q.contains("what is this document about") ||
                        q.contains("brief about the document");

        // 3. Build search request
        SearchRequest.Builder builder = SearchRequest.builder()
                .query(question)
                .topK(5)
                .filterExpression("docId == '" + docId + "'");

        // Apply threshold ONLY for normal factual queries
//        if (!isSummaryQuery) {
//            builder.similarityThreshold(0.5);
//        }

        SearchRequest searchRequest = builder.build();

        // 4. Retrieve similar chunks
        List<Document> docs = vectorStore.similaritySearch(searchRequest);



        docs.forEach(doc -> {
            System.out.println("-------------");
            System.out.println(doc.getText());
        });

        // 5. Handle no results
        if (docs == null || docs.isEmpty()) {
            return new QueryResponse(
                    "I could not find relevant information in the uploaded documents.",
                    question
            );
        }

        // 6. Build context
        String context = docs.stream()
                .map(Document::getText)
                .collect(Collectors.joining("\n---\n"));

        // 7. Summary prompt
        String summaryPrompt = """
                You are answering questions about an uploaded document.

                Provide a clear and concise summary of the document.

                Explain:
                - what the document is about
                - its main topics
                - its purpose

                Ignore:
                - page numbers
                - table of contents numbering
                - formatting artifacts
                - repeated headings

                Answer ONLY from the provided context.

                Context:
                %s

                Question:
                %s
                """;

        // 8. Normal QA prompt
        String otherPrompt = """
                You are a helpful AI assistant answering questions based ONLY on the provided document context.

                Instructions:
                - Answer only using the provided context.
                - If the answer is not available in the context, reply:
                  "I could not find relevant information in the uploaded documents."
                - Do not make up information.
                - Keep the answer clear, concise, and well-structured.
                - Use bullet points only when helpful.
                - Ignore table of contents entries, page numbers, and formatting artifacts.
                - If multiple relevant points exist, combine them into a single coherent answer.

                Context:
                %s

                Question:
                %s
                """;

        // 9. Select prompt
        String prompt = isSummaryQuery
                ? summaryPrompt.formatted(context, question)
                : otherPrompt.formatted(context, question);

        // 10. Generate answer
        String answer = chatClient.prompt(prompt)
                .call()
                .content();

        // 11. Return response
        return new QueryResponse(answer, question);
    }
}