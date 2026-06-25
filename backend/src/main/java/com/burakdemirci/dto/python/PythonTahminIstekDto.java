package com.burakdemirci.dto.python;

import com.fasterxml.jackson.annotation.JsonProperty;

public class PythonTahminIstekDto {

    private Double openness;
    private Double conscientiousness;
    private Double extraversion;
    private Double agreeableness;
    private Double neuroticism;

    @JsonProperty("top_k")
    private Integer topK;

    public PythonTahminIstekDto(Double openness, Double conscientiousness,
                                 Double extraversion, Double agreeableness,
                                 Double neuroticism, Integer topK) {
        this.openness = openness;
        this.conscientiousness = conscientiousness;
        this.extraversion = extraversion;
        this.agreeableness = agreeableness;
        this.neuroticism = neuroticism;
        this.topK = (topK != null && topK >= 1) ? topK : 5;
    }

    public Double getOpenness() { return openness; }
    public Double getConscientiousness() { return conscientiousness; }
    public Double getExtraversion() { return extraversion; }
    public Double getAgreeableness() { return agreeableness; }
    public Double getNeuroticism() { return neuroticism; }
    public Integer getTopK() { return topK; }
}