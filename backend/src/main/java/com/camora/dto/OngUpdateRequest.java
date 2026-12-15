package com.camora.dto;

import jakarta.validation.Valid;

public record OngUpdateRequest(
    String nome,
    String descricao,
    @Valid LocalDTO local,
    DadosContatoDTO dadosContato,
    IdentidadeVisualDTO identidadeVisual
) {}
