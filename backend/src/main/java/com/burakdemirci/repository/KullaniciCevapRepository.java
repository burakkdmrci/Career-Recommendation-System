package com.burakdemirci.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.burakdemirci.entity.KullaniciCevap;

@Repository
public interface KullaniciCevapRepository extends JpaRepository<KullaniciCevap, Long> {

}
