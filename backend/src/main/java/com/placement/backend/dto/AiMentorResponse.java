package com.placement.backend.dto;

import java.util.ArrayList;
import java.util.List;

public class AiMentorResponse {
    private String message;
    private List<String> suggestions;
    private ResponseType type;

    public AiMentorResponse() {
    }

    public AiMentorResponse(String message, List<String> suggestions, ResponseType type) {
        this.message = message;
        this.suggestions = suggestions;
        this.type = type;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public List<String> getSuggestions() {
        return suggestions;
    }

    public void setSuggestions(List<String> suggestions) {
        this.suggestions = suggestions;
    }

    public ResponseType getType() {
        return type;
    }

    public void setType(ResponseType type) {
        this.type = type;
    }

    public enum ResponseType {
        ADVICE,
        PROFILE_ANALYSIS,
        TRENDS,
        GREETING
    }

    public static AiMentorResponseBuilder builder() {
        return new AiMentorResponseBuilder();
    }

    public static class AiMentorResponseBuilder {
        private String message;
        private List<String> suggestions = new ArrayList<>();
        private ResponseType type;

        public AiMentorResponseBuilder message(String message) {
            this.message = message;
            return this;
        }

        public AiMentorResponseBuilder suggestions(List<String> suggestions) {
            this.suggestions = suggestions;
            return this;
        }

        public AiMentorResponseBuilder type(ResponseType type) {
            this.type = type;
            return this;
        }

        public AiMentorResponse build() {
            return new AiMentorResponse(message, suggestions, type);
        }
    }
}
