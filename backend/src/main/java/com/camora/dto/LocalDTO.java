package com.camora.dto;

import jakarta.validation.constraints.Size;

public record LocalDTO(
    Long id,
    @Size(max = 12, message = "CEP deve ter no máximo 12 caracteres") String cep,
    @Size(max = 40, message = "Tipo de logradouro deve ter no máximo 40 caracteres") String tipoLogradouro,
    @Size(max = 180, message = "Logradouro deve ter no máximo 180 caracteres") String logradouro,
    @Size(max = 100, message = "Bairro deve ter no máximo 100 caracteres") String bairro,
    @Size(max = 100, message = "Cidade deve ter no máximo 100 caracteres") String cidade,
    @Size(max = 2, message = "UF deve ter no máximo 2 caracteres") String uf,
    @Size(max = 20, message = "Número deve ter no máximo 20 caracteres") String numero,
    @Size(max = 120, message = "Complemento deve ter no máximo 120 caracteres") String complemento
) {}
