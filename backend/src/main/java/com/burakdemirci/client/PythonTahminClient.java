package com.burakdemirci.client;

import com.burakdemirci.dto.KisilikSkorlariDto;
import com.burakdemirci.dto.python.PythonTahminCevapDto;
import com.burakdemirci.dto.python.PythonTahminIstekDto;
import com.burakdemirci.exception.MlServiceException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class PythonTahminClient {

    private final RestTemplate restTemplate;
    private final String baseUrl;
    private final String tahminPath;
    private final int topK;

    public PythonTahminClient(
            @Value("${ml.service.base-url}") String baseUrl,
            @Value("${ml.service.tahmin-path:/predict}") String tahminPath,
            @Value("${ml.service.top-k:5}") int topK) {
        this.restTemplate = new RestTemplate();
        this.baseUrl = baseUrl;
        this.tahminPath = tahminPath;
        this.topK = topK;
    }

    public PythonTahminCevapDto tahminAl(KisilikSkorlariDto dto) {
        PythonTahminIstekDto istek = new PythonTahminIstekDto(
                dto.getOpenness(),
                dto.getConscientiousness(),
                dto.getExtraversion(),
                dto.getAgreeableness(),
                dto.getNeuroticism(),
                topK
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<PythonTahminIstekDto> entity = new HttpEntity<>(istek, headers);

        try {
            ResponseEntity<PythonTahminCevapDto> response = restTemplate.postForEntity(
                    baseUrl + tahminPath,
                    entity,
                    PythonTahminCevapDto.class
            );

            PythonTahminCevapDto body = response.getBody();

            if (body == null || body.getOnerilenAlanlar() == null || body.getOnerilenAlanlar().isEmpty()) {
                throw new MlServiceException("Python ML servisi boş bir tahmin sonucu döndü.");
            }

            return body;

        } catch (MlServiceException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new MlServiceException(
                    "Python ML servisine erişilemedi. Servisin çalıştığını kontrol edin. Detay: " + ex.getMessage(), ex);
        }
    }
}