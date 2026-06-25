package com.burakdemirci.service;

import com.burakdemirci.client.PythonTahminClient;
import com.burakdemirci.dto.AlanUyumDto;
import com.burakdemirci.dto.KisilikSkorlariDto;
import com.burakdemirci.dto.OneriSonucuDto;
import com.burakdemirci.dto.SelectionRequestDto;
import com.burakdemirci.dto.python.PythonAlanUyumDto;
import com.burakdemirci.dto.python.PythonTahminCevapDto;
import com.burakdemirci.entity.KullaniciSonucu;
import com.burakdemirci.exception.MlServiceException;
import com.burakdemirci.repository.KullaniciSonucuRepository;
import com.burakdemirci.session.PredictionSession;
import com.burakdemirci.session.PredictionSessionStore;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class KariyerOneriService {

    private final PythonTahminClient pythonTahminClient;
    private final PredictionSessionStore sessionStore;
    private final KullaniciSonucuRepository kullaniciSonucuRepository;

    public KariyerOneriService(PythonTahminClient pythonTahminClient,
                                PredictionSessionStore sessionStore,
                                KullaniciSonucuRepository kullaniciSonucuRepository) {
        this.pythonTahminClient = pythonTahminClient;
        this.sessionStore = sessionStore;
        this.kullaniciSonucuRepository = kullaniciSonucuRepository;
    }

    public OneriSonucuDto tahminYap(KisilikSkorlariDto dto) {
        PythonTahminCevapDto pythonCevap = pythonTahminClient.tahminAl(dto);

        List<AlanUyumDto> alanlar = pythonCevap.getOnerilenAlanlar().stream()
                .map(p -> new AlanUyumDto(p.getAlanAdi(), p.getUyumSkoru(), p.getAciklama()))
                .collect(Collectors.toList());

        // Session oluştur, OCEAN skorlarını sakla
        String sessionId = UUID.randomUUID().toString();
        PredictionSession session = new PredictionSession();
        session.setSessionId(sessionId);
        session.setOpenness(dto.getOpenness());
        session.setConscientiousness(dto.getConscientiousness());
        session.setExtraversion(dto.getExtraversion());
        session.setAgreeableness(dto.getAgreeableness());
        session.setNeuroticism(dto.getNeuroticism());
        session.setOneriler(alanlar.stream().map(AlanUyumDto::getAlanAdi).collect(Collectors.toList()));
        sessionStore.save(session);

        return new OneriSonucuDto(sessionId, alanlar, pythonCevap.getGenelDegerlendirme());
    }

    public void secimiKaydet(SelectionRequestDto dto) {
        PredictionSession session = sessionStore.get(dto.getSessionId());
        if (session == null) {
            throw new MlServiceException("Oturum bulunamadı. Lütfen testi tekrar çözün.");
        }

        KullaniciSonucu sonuc = new KullaniciSonucu();
        sonuc.setOpenness(session.getOpenness());
        sonuc.setConscientiousness(session.getConscientiousness());
        sonuc.setExtraversion(session.getExtraversion());
        sonuc.setAgreeableness(session.getAgreeableness());
        sonuc.setNeuroticism(session.getNeuroticism());
        sonuc.setSecilenAlan(dto.getSecilenAlan());

        kullaniciSonucuRepository.save(sonuc);
        sessionStore.remove(dto.getSessionId());
    }
}