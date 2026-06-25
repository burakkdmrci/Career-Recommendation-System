package com.burakdemirci.entity;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "kullanici_cevaplari")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class KullaniciCevap {
	
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

   
    @Column(nullable = false)
    private Double openness;

    @Column(nullable = false)
    private Double conscientiousness;

    @Column(nullable = false)
    private Double extraversion;

    @Column(nullable = false)
    private Double agreeableness;

    @Column(nullable = false)
    private Double neuroticism; 

    @Column(nullable = false, length = 100)
    private String tahminEdilenAlan;

    @Column(nullable = false)
    private Double uyumSkoru; 
    
    @OneToMany(mappedBy = "kullaniciCevap", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<AlanTahminSonucu> tahminSonuclari;

}
