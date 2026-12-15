package com.camora.repository;

import com.camora.model.Notificacao;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificacaoRepository extends JpaRepository<Notificacao, Long> {
    List<Notificacao> findByUsuarioCpfOrderByDataCriacaoDesc(String usuarioCpf);
    long countByUsuarioCpfAndLidaFalse(String usuarioCpf);
    void deleteByEventoId(Long eventoId);
}
