package com.burakdemirci.dto;

public class AlanUyumDto {

    private String alanAdi;
    private Double uyumSkoru;
    private String aciklama;

    public AlanUyumDto(String alanAdi, Double uyumSkoru, String aciklama) {
        this.alanAdi = alanAdi;
        this.uyumSkoru = uyumSkoru;
        this.aciklama = aciklama;
    }

    public String getAlanAdi() { return alanAdi; }
    public Double getUyumSkoru() { return uyumSkoru; }
    public String getAciklama() { return aciklama; }
}