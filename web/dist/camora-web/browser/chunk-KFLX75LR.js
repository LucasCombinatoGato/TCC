import {
  HttpClient,
  Injectable,
  environment,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-OECZ42HB.js";

// src/app/services/tematica.service.ts
var TematicaService = class _TematicaService {
  http;
  baseUrl = `${environment.apiUrl}/tematicas`;
  constructor(http) {
    this.http = http;
  }
  listarTodas() {
    return this.http.get(this.baseUrl);
  }
  static \u0275fac = function TematicaService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TematicaService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TematicaService, factory: _TematicaService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TematicaService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

export {
  TematicaService
};
//# sourceMappingURL=chunk-KFLX75LR.js.map
