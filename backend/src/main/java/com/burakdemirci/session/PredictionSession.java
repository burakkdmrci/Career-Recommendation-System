package com.burakdemirci.session;

import java.util.List;

public class PredictionSession {

    private String sessionId;
    private Double openness;
    private Double conscientiousness;
    private Double extraversion;
    private Double agreeableness;
    private Double neuroticism;
    private List<String> oneriler;

    public String getSessionId() { return sessionId; }
    public void setSessionId(String sessionId) { this.sessionId = sessionId; }
    public Double getOpenness() { return openness; }
    public void setOpenness(Double openness) { this.openness = openness; }
    public Double getConscientiousness() { return conscientiousness; }
    public void setConscientiousness(Double conscientiousness) { this.conscientiousness = conscientiousness; }
    public Double getExtraversion() { return extraversion; }
    public void setExtraversion(Double extraversion) { this.extraversion = extraversion; }
    public Double getAgreeableness() { return agreeableness; }
    public void setAgreeableness(Double agreeableness) { this.agreeableness = agreeableness; }
    public Double getNeuroticism() { return neuroticism; }
    public void setNeuroticism(Double neuroticism) { this.neuroticism = neuroticism; }
    public List<String> getOneriler() { return oneriler; }
    public void setOneriler(List<String> oneriler) { this.oneriler = oneriler; }
}