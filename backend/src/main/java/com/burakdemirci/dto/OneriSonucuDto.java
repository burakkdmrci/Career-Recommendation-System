package com.burakdemirci.dto;

import java.util.List;

public class OneriSonucuDto {

    private String sessionId;
    private List<AlanUyumDto> onerilenAlanlar;
    private String genelDegerlendirme;

    public OneriSonucuDto(String sessionId, List<AlanUyumDto> onerilenAlanlar, String genelDegerlendirme) {
        this.sessionId = sessionId;
        this.onerilenAlanlar = onerilenAlanlar;
        this.genelDegerlendirme = genelDegerlendirme;
    }

    public String getSessionId() { return sessionId; }
    public List<AlanUyumDto> getOnerilenAlanlar() { return onerilenAlanlar; }
    public String getGenelDegerlendirme() { return genelDegerlendirme; }
}