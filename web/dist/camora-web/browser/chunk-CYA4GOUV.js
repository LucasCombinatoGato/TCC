import {
  HttpClient,
  Injectable,
  environment,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-OECZ42HB.js";

// src/app/services/ong.service.ts
var OngService = class _OngService {
  http;
  baseUrl = `${environment.apiUrl}/ongs`;
  constructor(http) {
    this.http = http;
  }
  listarTodas() {
    return this.http.get(this.baseUrl);
  }
  buscarPorId(id) {
    return this.http.get(`${this.baseUrl}/${id}`);
  }
  meuPerfil() {
    return this.http.get(`${this.baseUrl}/me`);
  }
  atualizarMeuPerfil(payload) {
    return this.http.put(`${this.baseUrl}/me`, payload);
  }
  atualizarIdentidadeVisual(dto) {
    return this.http.put(`${this.baseUrl}/me/identidade-visual`, dto);
  }
  restaurarIdentidadePadrao() {
    return this.http.post(`${this.baseUrl}/me/identidade-visual/padrao`, {});
  }
  static \u0275fac = function OngService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OngService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _OngService, factory: _OngService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OngService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  OngService
};
//# sourceMappingURL=chunk-CYA4GOUV.js.map
