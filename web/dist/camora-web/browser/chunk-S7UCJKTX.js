import {
  HttpClient,
  Injectable,
  Router,
  __spreadProps,
  __spreadValues,
  computed,
  environment,
  setClassMetadata,
  signal,
  tap,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-OECZ42HB.js";

// src/app/services/auth.service.ts
var STORAGE_KEY = "camora_auth_session";
var AuthService = class _AuthService {
  http;
  router;
  baseUrl = `${environment.apiUrl}/auth`;
  sessionSignal = signal(this.loadSession());
  currentUser = this.sessionSignal.asReadonly();
  isLoggedIn = computed(() => this.sessionSignal() !== null);
  userRole = computed(() => this.sessionSignal()?.role ?? null);
  isCreator = computed(() => {
    const role = this.userRole();
    return role === "ROLE_PRODUCER" || role === "ROLE_ONG";
  });
  constructor(http, router) {
    this.http = http;
    this.router = router;
  }
  login(payload) {
    return this.http.post(`${this.baseUrl}/login`, payload).pipe(tap((res) => this.saveSession(res)));
  }
  registrarUsuario(payload) {
    return this.http.post(`${this.baseUrl}/register/usuario`, payload).pipe(tap((res) => this.saveSession(res)));
  }
  registrarProdutor(payload) {
    return this.http.post(`${this.baseUrl}/register/produtor`, payload).pipe(tap((res) => this.saveSession(res)));
  }
  registrarOng(payload) {
    return this.http.post(`${this.baseUrl}/register/ong`, payload).pipe(tap((res) => this.saveSession(res)));
  }
  atualizarIdentidadeSessao(identidade, novoNome) {
    const current = this.sessionSignal();
    if (!current)
      return;
    const updated = __spreadProps(__spreadValues({}, current), {
      nome: novoNome ?? current.nome,
      identidadeVisual: identidade
    });
    this.saveSession(updated);
  }
  logout() {
    localStorage.removeItem(STORAGE_KEY);
    this.sessionSignal.set(null);
    this.router.navigate(["/"]);
  }
  getToken() {
    return this.sessionSignal()?.token ?? null;
  }
  saveSession(auth) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
    this.sessionSignal.set(auth);
  }
  loadSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
  static \u0275fac = function AuthService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AuthService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(Router));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }, { type: Router }], null);
})();

// src/app/services/toast.service.ts
var ToastService = class _ToastService {
  nextId = 1;
  toasts = signal([]);
  show(text, type = "info", durationMs = 4200) {
    const id = this.nextId++;
    this.toasts.update((list) => [...list, { id, text, type }]);
    setTimeout(() => this.dismiss(id), durationMs);
  }
  success(text) {
    this.show(text, "success");
  }
  error(text) {
    this.show(text, "error", 5500);
  }
  dismiss(id) {
    this.toasts.update((list) => list.filter((t) => t.id !== id));
  }
  static \u0275fac = function ToastService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToastService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ToastService, factory: _ToastService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToastService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

export {
  AuthService,
  ToastService
};
//# sourceMappingURL=chunk-S7UCJKTX.js.map
