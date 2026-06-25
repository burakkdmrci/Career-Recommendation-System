package com.burakdemirci.repository;

import com.burakdemirci.entity.KullaniciSonucu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface KullaniciSonucuRepository extends JpaRepository<KullaniciSonucu, Long> {
}