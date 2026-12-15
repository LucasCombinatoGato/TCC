package com.camora.dto;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.time.LocalTime;

public record InformacoesDiaDTO(
    Long id,
    @NotNull(message = "Data do dia é obrigatória") LocalDate data,
    @NotNull(message = "Hora de início é obrigatória") LocalTime horaInicio,
    LocalTime horaIntervalo,
    @NotNull(message = "Hora final é obrigatória") LocalTime horaFinal
) {}
