package com.burakdemirci.dto;

public class SelectionRequestDto {

    private String sessionId;
    private String secilenAlan;

    public String getSessionId() { return sessionId; }
    public void setSessionId(String sessionId) { this.sessionId = sessionId; }
    public String getSecilenAlan() { return secilenAlan; }
    public void setSecilenAlan(String secilenAlan) { this.secilenAlan = secilenAlan; }
}