package com.burakdemirci.controller;

import com.burakdemirci.dto.KisilikSkorlariDto;
import com.burakdemirci.dto.OneriSonucuDto;
import com.burakdemirci.dto.SelectionRequestDto;
import com.burakdemirci.service.KariyerOneriService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/kariyer")
public class KariyerOneriController {

    private final KariyerOneriService kariyerOneriService;

    public KariyerOneriController(KariyerOneriService kariyerOneriService) {
        this.kariyerOneriService = kariyerOneriService;
    }

    /**
     * OCEAN skorlarını alır, ML'den tahmin ister, session oluşturur.
     * POST /api/v1/kariyer/tahmin
     */
    @PostMapping("/tahmin")
    public ResponseEntity<OneriSonucuDto> tahmin(@RequestBody KisilikSkorlariDto dto) {
        OneriSonucuDto sonuc = kariyerOneriService.tahminYap(dto);
        return ResponseEntity.ok(sonuc);
    }

    /**
     * Kullanıcının seçtiği alanı ve OCEAN skorlarını DB'ye yazar.
     * POST /api/v1/kariyer/secim
     */
    @PostMapping("/secim")
    public ResponseEntity<Void> secimKaydet(@RequestBody SelectionRequestDto dto) {
        kariyerOneriService.secimiKaydet(dto);
        return ResponseEntity.ok().build();
    }
}