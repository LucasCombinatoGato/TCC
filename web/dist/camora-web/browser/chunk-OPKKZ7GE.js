import {
  HttpClient,
  Injectable,
  environment,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-OECZ42HB.js";

// src/app/services/produtor.service.ts
var ProdutorService = class _ProdutorService {
  http;
  baseUrl = `${environment.apiUrl}/produtores`;
  constructor(http) {
    this.http = http;
  }
  listarTodos() {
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
  static \u0275fac = function ProdutorService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProdutorService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ProdutorService, factory: _ProdutorService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProdutorService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  ProdutorService
};
//# sourceMappingURL=chunk-OPKKZ7GE.js.map
