package com.burakdemirci.dto.python;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

public class PythonTahminCevapDto {

    @JsonProperty("onerilen_alanlar")
    private List<PythonAlanUyumDto> onerilenAlanlar;

    @JsonProperty("genel_degerlendirme")
    private String genelDegerlendirme;

    public List<PythonAlanUyumDto> getOnerilenAlanlar() { return onerilenAlanlar; }
    public void setOnerilenAlanlar(List<PythonAlanUyumDto> onerilenAlanlar) { this.onerilenAlanlar = onerilenAlanlar; }
    public String getGenelDegerlendirme() { return genelDegerlendirme; }
    public void setGenelDegerlendirme(String genelDegerlendirme) { this.genelDegerlendirme = genelDegerlendirme; }
}