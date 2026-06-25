package com.burakdemirci.dto.python;

import com.fasterxml.jackson.annotation.JsonProperty;

public class PythonAlanUyumDto {

    @JsonProperty("alan_adi")
    private String alanAdi;

    @JsonProperty("uyum_skoru")
    private Double uyumSkoru;

    @JsonProperty("aciklama")
    private String aciklama;

    public String getAlanAdi() { return alanAdi; }
    public void setAlanAdi(String alanAdi) { this.alanAdi = alanAdi; }
    public Double getUyumSkoru() { return uyumSkoru; }
    public void setUyumSkoru(Double uyumSkoru) { this.uyumSkoru = uyumSkoru; }
    public String getAciklama() { return aciklama; }
    public void setAciklama(String aciklama) { this.aciklama = aciklama; }
}