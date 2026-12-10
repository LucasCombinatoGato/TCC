import {
  HttpClient,
  HttpParams,
  Injectable,
  environment,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-OECZ42HB.js";

// src/app/services/evento.service.ts
var EventoService = class _EventoService {
  http;
  baseUrl = `${environment.apiUrl}/eventos`;
  constructor(http) {
    this.http = http;
  }
  listarPublicos(filtros = {}) {
    let params = new HttpParams();
    if (filtros.q?.trim())
      params = params.set("q", filtros.q.trim());
    if (filtros.tematicaId)
      params = params.set("tematicaId", String(filtros.tematicaId));
    if (filtros.cidade?.trim())
      params = params.set("cidade", filtros.cidade.trim());
    if (filtros.uf?.trim())
      params = params.set("uf", filtros.uf.trim().toUpperCase());
    if (filtros.gratuito !== null && filtros.gratuito !== void 0) {
      params = params.set("gratuito", String(filtros.gratuito));
    }
    if (filtros.dataInicio)
      params = params.set("dataInicio", filtros.dataInicio);
    if (filtros.dataFim)
      params = params.set("dataFim", filtros.dataFim);
    if (filtros.tipoAmbito)
      params = params.set("tipoAmbito", filtros.tipoAmbito);
    if (filtros.ongId)
      params = params.set("ongId", String(filtros.ongId));
    if (filtros.produtorId)
      params = params.set("produtorId", String(filtros.produtorId));
    return this.http.get(this.baseUrl, { params });
  }
  listarMeusEventos() {
    return this.http.get(`${this.baseUrl}/meus`);
  }
  buscarPorId(id) {
    return this.http.get(`${this.baseUrl}/${id}`);
  }
  criar(payload) {
    return this.http.post(this.baseUrl, payload);
  }
  atualizar(id, payload) {
    return this.http.put(`${this.baseUrl}/${id}`, payload);
  }
  publicar(id) {
    return this.http.patch(`${this.baseUrl}/${id}/publicar`, {});
  }
  despublicar(id) {
    return this.http.patch(`${this.baseUrl}/${id}/despublicar`, {});
  }
  cancelar(id) {
    return this.http.patch(`${this.baseUrl}/${id}/cancelar`, {});
  }
  excluir(id) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
  static \u0275fac = function EventoService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EventoService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _EventoService, factory: _EventoService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventoService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  EventoService
};
//# sourceMappingURL=chunk-CO56TYZG.js.map
