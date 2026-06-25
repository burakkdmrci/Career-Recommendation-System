package com.burakdemirci.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "kullanici_sonuclari")
public class KullaniciSonucu {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double openness;
    private Double conscientiousness;
    private Double extraversion;
    private Double agreeableness;
    private Double neuroticism;

    private String secilenAlan;

    @Column(name = "olusturma_zamani")
    private LocalDateTime olusturmaZamani;

    @PrePersist
    protected void onCreate() {
        this.olusturmaZamani = LocalDateTime.now();
    }

    public Long getId() { return id; }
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
    public String getSecilenAlan() { return secilenAlan; }
    public void setSecilenAlan(String secilenAlan) { this.secilenAlan = secilenAlan; }
    public LocalDateTime getOlusturmaZamani() { return olusturmaZamani; }
}