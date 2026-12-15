package com.camora.dto;

import jakarta.validation.Valid;

public record ProdutorUpdateRequest(
    String nomeEmpresa,
    @Valid LocalDTO local,
    DadosContatoDTO dadosContato,
    IdentidadeVisualDTO identidadeVisual
) {}
