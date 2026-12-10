import {
  HttpClient,
  Injectable,
  environment,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-OECZ42HB.js";

// src/app/services/usuario.service.ts
var UsuarioService = class _UsuarioService {
  http;
  baseUrl = `${environment.apiUrl}/usuarios`;
  constructor(http) {
    this.http = http;
  }
  meuPerfil() {
    return this.http.get(`${this.baseUrl}/me`);
  }
  atualizarPreferencias(tematicasIds) {
    return this.http.put(`${this.baseUrl}/me/preferencias`, { tematicasIds });
  }
  listarEventosSalvos() {
    return this.http.get(`${this.baseUrl}/me/eventos-salvos`);
  }
  salvarEvento(eventoId) {
    return this.http.post(`${this.baseUrl}/me/eventos-salvos/${eventoId}`, {});
  }
  removerEventoSalvo(eventoId) {
    return this.http.delete(`${this.baseUrl}/me/eventos-salvos/${eventoId}`);
  }
  static \u0275fac = function UsuarioService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UsuarioService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UsuarioService, factory: _UsuarioService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UsuarioService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  UsuarioService
};
//# sourceMappingURL=chunk-G46B477I.js.map
