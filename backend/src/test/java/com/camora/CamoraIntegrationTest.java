package com.camora;

import com.camora.dto.*;
import com.camora.model.Role;
import com.camora.model.StatusEvento;
import com.camora.model.TipoAmbito;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class CamoraIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void deveListarTematicasPublicas() throws Exception {
        mockMvc.perform(get("/api/tematicas"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].nome").exists());
    }

    @Test
    void deveRegistrarProdutorECriarPublicarEventoComWhiteLabel() throws Exception {
        RegistroProdutorRequest reg = new RegistroProdutorRequest(
                "11.222.333/0001-81",
                "Produtora Teste Camora",
                "teste.produtor@camora.com",
                "Senha123!",
                new LocalDTO(null, "01310-100", "Avenida", "Paulista", "Bela Vista", "São Paulo", "SP", "100", null),
                new DadosContatoDTO(null, "contato@teste.com", "(11) 91234-5678", "@teste", "https://teste.com"),
                new IdentidadeVisualDTO(null, null, "#471CA8", "#884AB2", "#FF930A", true)
        );

        MvcResult regRes = mockMvc.perform(post("/api/auth/register/produtor")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(reg)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andExpect(jsonPath("$.role").value(Role.ROLE_PRODUCER.name()))
                .andReturn();

        AuthResponse auth = objectMapper.readValue(regRes.getResponse().getContentAsString(), AuthResponse.class);

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new LoginRequest("teste.produtor@camora.com", "Senha123!", Role.ROLE_PRODUCER))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty());

        EventoRequest eventoReq = new EventoRequest(
                "Encontro Teste Camora",
                "Descrição do evento de integração.",
                LocalDateTime.now().plusDays(5),
                LocalDateTime.now().plusDays(5).plusHours(4),
                "Livre",
                false,
                BigDecimal.ZERO,
                null,
                TipoAmbito.EVENTO,
                StatusEvento.RASCUNHO,
                1L,
                new LocalDTO(null, "01310-100", "Avenida", "Paulista", "Bela Vista", "São Paulo", "SP", "200", null),
                List.of(),
                List.of(new TipoIngressoDTO(null, "Entrada Franca", "Acesso livre", BigDecimal.ZERO, 100, "Gratuito", "https://camora.dev"))
        );

        MvcResult evtRes = mockMvc.perform(post("/api/eventos")
                        .header("Authorization", "Bearer " + auth.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(eventoReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("RASCUNHO"))
                .andReturn();

        EventoResponse criado = objectMapper.readValue(evtRes.getResponse().getContentAsString(), EventoResponse.class);

        mockMvc.perform(patch("/api/eventos/" + criado.id() + "/publicar")
                        .header("Authorization", "Bearer " + auth.token()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PUBLICADO"));

        mockMvc.perform(get("/api/eventos/" + criado.id()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nome").value("Encontro Teste Camora"));
    }

    @Test
    void deveRegistrarOngUsuarioSalvarEventoENotificarAoCancelar() throws Exception {
        RegistroOngRequest ongReq = new RegistroOngRequest(
                "99.888.777/0001-66",
                "ONG Acolher",
                "Ações comunitárias",
                "ong.acolher@camora.com",
                "Senha123!",
                new LocalDTO(null, "01001-000", "Praça", "da Sé", "Sé", "São Paulo", "SP", "10", null),
                null,
                null
        );

        MvcResult ongRes = mockMvc.perform(post("/api/auth/register/ong")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(ongReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.role").value(Role.ROLE_ONG.name()))
                .andReturn();
        AuthResponse ongAuth = objectMapper.readValue(ongRes.getResponse().getContentAsString(), AuthResponse.class);

        EventoRequest acaoReq = new EventoRequest(
                "Mutirão Solidário",
                "Ação aberta ao público.",
                LocalDateTime.now().plusDays(10),
                LocalDateTime.now().plusDays(10).plusHours(6),
                "Livre",
                false,
                BigDecimal.ZERO,
                null,
                TipoAmbito.ACAO_SOCIAL,
                StatusEvento.PUBLICADO,
                3L,
                new LocalDTO(null, "01001-000", "Praça", "da Sé", "Sé", "São Paulo", "SP", "10", null),
                List.of(),
                List.of(
                        new TipoIngressoDTO(null, "Gratuito", "Acesso livre", BigDecimal.ZERO, 100, null, null),
                        new TipoIngressoDTO(null, "Apoio VIP", "Com camiseta", new BigDecimal("50.00"), 20, null, null)
                )
        );

        MvcResult evtRes = mockMvc.perform(post("/api/eventos")
                        .header("Authorization", "Bearer " + ongAuth.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(acaoReq)))
                .andExpect(status().isCreated())
                .andReturn();
        EventoResponse acao = objectMapper.readValue(evtRes.getResponse().getContentAsString(), EventoResponse.class);

        // Evento com opção gratuita não deve aparecer em gratuito=false
        mockMvc.perform(get("/api/eventos").param("gratuito", "false"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[?(@.id == " + acao.id() + ")]").isEmpty());

        RegistroUsuarioRequest userReq = new RegistroUsuarioRequest(
                "555.666.777-88",
                "Maria Exploradora",
                "maria.user@camora.com",
                "Senha123!",
                new LocalDTO(null, null, null, null, "Centro", "São Paulo", "SP", null, null),
                List.of(3L, 3L)
        );

        MvcResult userRes = mockMvc.perform(post("/api/auth/register/usuario")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(userReq)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.role").value(Role.ROLE_USER.name()))
                .andReturn();
        AuthResponse userAuth = objectMapper.readValue(userRes.getResponse().getContentAsString(), AuthResponse.class);

        // Atualizar preferências com IDs repetidos não deve falhar
        mockMvc.perform(put("/api/usuarios/me/preferencias")
                        .header("Authorization", "Bearer " + userAuth.token())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new AtualizarPreferenciasRequest(List.of(1L, 3L, 1L)))))
                .andExpect(status().isOk());

        // Salvar evento
        mockMvc.perform(post("/api/usuarios/me/eventos-salvos/" + acao.id())
                        .header("Authorization", "Bearer " + userAuth.token()))
                .andExpect(status().isCreated());

        // Cancelar evento gera notificação
        mockMvc.perform(patch("/api/eventos/" + acao.id() + "/cancelar")
                        .header("Authorization", "Bearer " + ongAuth.token()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CANCELADO"));

        mockMvc.perform(get("/api/notificacoes")
                        .header("Authorization", "Bearer " + userAuth.token()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].eventoId").value(acao.id()));

        // Token inválido não deve causar 500 em endpoint público
        mockMvc.perform(get("/api/eventos")
                        .header("Authorization", "Bearer token-invalido"))
                .andExpect(status().isOk());
    }
}
