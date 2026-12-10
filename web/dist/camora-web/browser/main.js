import {
  AuthService,
  ToastService
} from "./chunk-S7UCJKTX.js";
import {
  CommonModule,
  Component,
  HttpClient,
  Injectable,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  ThemeService,
  __spreadProps,
  __spreadValues,
  bootstrapApplication,
  computed,
  environment,
  inject,
  provideHttpClient,
  provideRouter,
  setClassMetadata,
  signal,
  withInMemoryScrolling,
  withInterceptors,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-OECZ42HB.js";

// src/app/services/notificacao.service.ts
var NotificacaoService = class _NotificacaoService {
  http;
  baseUrl = `${environment.apiUrl}/notificacoes`;
  constructor(http) {
    this.http = http;
  }
  listar() {
    return this.http.get(this.baseUrl);
  }
  contarNaoLidas() {
    return this.http.get(`${this.baseUrl}/nao-lidas/count`);
  }
  marcarComoLida(id) {
    return this.http.patch(`${this.baseUrl}/${id}/lida`, {});
  }
  marcarTodasComoLidas() {
    return this.http.patch(`${this.baseUrl}/ler-todas`, {});
  }
  static \u0275fac = function NotificacaoService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotificacaoService)(\u0275\u0275inject(HttpClient));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NotificacaoService, factory: _NotificacaoService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificacaoService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/components/navbar/navbar.component.ts
var _c0 = () => ({ exact: true });
var _c1 = (a0) => ["/eventos", a0];
var _forTrack0 = ($index, $item) => $item.id;
function NavbarComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 14);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_20_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menuOpen.set(false));
    });
    \u0275\u0275text(1, "\xC1rea do Criador");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 15);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_20_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menuOpen.set(false));
    });
    \u0275\u0275text(3, "White-Label");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 16);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_20_Template_a_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menuOpen.set(false));
    });
    \u0275\u0275text(5, "Meu Perfil");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_Conditional_21_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.naoLidas());
  }
}
function NavbarComponent_Conditional_21_Conditional_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_21_Conditional_4_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.marcarTodas());
    });
    \u0275\u0275text(1, "Marcar todas como lidas");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_Conditional_21_Conditional_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 22);
    \u0275\u0275text(1, "Nenhuma atualiza\xE7\xE3o nos eventos salvos at\xE9 o momento.");
    \u0275\u0275elementEnd();
  }
}
function NavbarComponent_Conditional_21_Conditional_4_Conditional_6_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_21_Conditional_4_Conditional_6_For_1_Template_div_click_0_listener() {
      const n_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.marcarLida(n_r6));
    });
    \u0275\u0275elementStart(1, "a", 26);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_21_Conditional_4_Conditional_6_For_1_Template_a_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.notifOpen.set(false));
    });
    \u0275\u0275elementStart(2, "strong");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const n_r6 = ctx.$implicit;
    \u0275\u0275classProp("unread", !n_r6.lida);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(5, _c1, n_r6.eventoId));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r6.eventoNome);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r6.mensagem);
  }
}
function NavbarComponent_Conditional_21_Conditional_4_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, NavbarComponent_Conditional_21_Conditional_4_Conditional_6_For_1_Template, 6, 7, "div", 24, _forTrack0);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275repeater(ctx_r1.notificacoes());
  }
}
function NavbarComponent_Conditional_21_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19)(1, "div", 20)(2, "strong");
    \u0275\u0275text(3, "Notifica\xE7\xF5es");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, NavbarComponent_Conditional_21_Conditional_4_Conditional_4_Template, 2, 0, "button", 21);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, NavbarComponent_Conditional_21_Conditional_4_Conditional_5_Template, 2, 0, "p", 22)(6, NavbarComponent_Conditional_21_Conditional_4_Conditional_6_Template, 2, 0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ctx_r1.naoLidas() > 0 ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.notificacoes().length === 0 ? 5 : 6);
  }
}
function NavbarComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "button", 17);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_21_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.toggleNotif());
    });
    \u0275\u0275text(2, " Avisos ");
    \u0275\u0275template(3, NavbarComponent_Conditional_21_Conditional_3_Template, 2, 1, "span", 18);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, NavbarComponent_Conditional_21_Conditional_4_Template, 7, 2, "div", 19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.naoLidas() > 0 ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.notifOpen() ? 4 : -1);
  }
}
function NavbarComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "span", 28);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 29);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "button", 30);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_23_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.logout());
    });
    \u0275\u0275text(6, "Sair");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.roleBadge());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate((tmp_2_0 = ctx_r1.auth.currentUser()) == null ? null : tmp_2_0.nome);
  }
}
function NavbarComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "a", 31);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_24_Template_a_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menuOpen.set(false));
    });
    \u0275\u0275text(1, "Entrar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "a", 32);
    \u0275\u0275listener("click", function NavbarComponent_Conditional_24_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.menuOpen.set(false));
    });
    \u0275\u0275text(3, "Cadastrar");
    \u0275\u0275elementEnd();
  }
}
var NavbarComponent = class _NavbarComponent {
  auth = inject(AuthService);
  theme = inject(ThemeService);
  notificacaoService = inject(NotificacaoService);
  menuOpen = signal(false);
  notifOpen = signal(false);
  notificacoes = signal([]);
  naoLidas = signal(0);
  roleBadge = computed(() => {
    switch (this.auth.userRole()) {
      case "ROLE_PRODUCER":
        return "Produtor";
      case "ROLE_ONG":
        return "ONG";
      case "ROLE_USER":
        return "Explorador";
      default:
        return "";
    }
  });
  ngOnInit() {
    if (this.auth.userRole() === "ROLE_USER") {
      this.carregarNotificacoes();
    }
  }
  toggleNotif() {
    const next = !this.notifOpen();
    this.notifOpen.set(next);
    if (next) {
      this.carregarNotificacoes();
    }
  }
  carregarNotificacoes() {
    if (this.auth.userRole() !== "ROLE_USER")
      return;
    this.notificacaoService.listar().subscribe({
      next: (list) => {
        this.notificacoes.set(list);
        this.naoLidas.set(list.filter((n) => !n.lida).length);
      },
      error: () => {
      }
    });
  }
  marcarLida(n) {
    if (n.lida)
      return;
    this.notificacaoService.marcarComoLida(n.id).subscribe({
      next: (updated) => {
        this.notificacoes.update((list) => list.map((item) => item.id === updated.id ? updated : item));
        this.naoLidas.update((c) => Math.max(0, c - 1));
      }
    });
  }
  marcarTodas() {
    this.notificacaoService.marcarTodasComoLidas().subscribe({
      next: () => {
        this.notificacoes.update((list) => list.map((n) => __spreadProps(__spreadValues({}, n), { lida: true })));
        this.naoLidas.set(0);
      }
    });
  }
  logout() {
    this.menuOpen.set(false);
    this.notifOpen.set(false);
    this.theme.resetToDefault();
    this.auth.logout();
  }
  static \u0275fac = function NavbarComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NavbarComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NavbarComponent, selectors: [["app-navbar"]], decls: 25, vars: 10, consts: [[1, "camora-navbar"], [1, "container", "nav-inner"], ["routerLink", "/", 1, "brand", 3, "click"], ["alt", "Camora Camale\xE3o", 1, "brand-logo", 3, "src"], [1, "brand-text"], [1, "font-display", "brand-title"], [1, "brand-sub"], ["type", "button", "aria-label", "Alternar menu", 1, "hamburger", 3, "click"], [1, "nav-links"], ["routerLink", "/", "routerLinkActive", "active", 3, "click", "routerLinkActiveOptions"], ["routerLink", "/eventos", "routerLinkActive", "active", 3, "click"], ["routerLink", "/ongs", "routerLinkActive", "active", 3, "click"], [1, "notif-wrapper"], [1, "nav-actions"], ["routerLink", "/area-criador", "routerLinkActive", "active", 3, "click"], ["routerLink", "/identidade-visual", "routerLinkActive", "active", 3, "click"], ["routerLink", "/perfil-produtor", "routerLinkActive", "active", 3, "click"], ["type", "button", 1, "notif-btn", 3, "click"], [1, "notif-count"], [1, "notif-dropdown", "surface-card"], [1, "notif-header"], ["type", "button", 1, "link-btn"], [1, "notif-empty"], ["type", "button", 1, "link-btn", 3, "click"], [1, "notif-item", 3, "unread"], [1, "notif-item", 3, "click"], [3, "click", "routerLink"], [1, "user-pill"], [1, "role-tag"], [1, "user-name"], ["type", "button", 1, "btn", "btn-ghost", "btn-sm", 3, "click"], ["routerLink", "/login", 1, "btn", "btn-ghost", "btn-sm", 3, "click"], ["routerLink", "/cadastro", 1, "btn", "btn-accent", "btn-sm", 3, "click"]], template: function NavbarComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 0)(1, "div", 1)(2, "a", 2);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_2_listener() {
        return ctx.menuOpen.set(false);
      });
      \u0275\u0275element(3, "img", 3);
      \u0275\u0275elementStart(4, "div", 4)(5, "span", 5);
      \u0275\u0275text(6, "CAMORA");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "span", 6);
      \u0275\u0275text(8, "Eventos & A\xE7\xF5es Sociais");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(9, "button", 7);
      \u0275\u0275listener("click", function NavbarComponent_Template_button_click_9_listener() {
        return ctx.menuOpen.set(!ctx.menuOpen());
      });
      \u0275\u0275element(10, "span")(11, "span")(12, "span");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "nav", 8)(14, "a", 9);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_14_listener() {
        return ctx.menuOpen.set(false);
      });
      \u0275\u0275text(15, "In\xEDcio");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "a", 10);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_16_listener() {
        return ctx.menuOpen.set(false);
      });
      \u0275\u0275text(17, "Eventos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "a", 11);
      \u0275\u0275listener("click", function NavbarComponent_Template_a_click_18_listener() {
        return ctx.menuOpen.set(false);
      });
      \u0275\u0275text(19, "ONGs");
      \u0275\u0275elementEnd();
      \u0275\u0275template(20, NavbarComponent_Conditional_20_Template, 6, 0)(21, NavbarComponent_Conditional_21_Template, 5, 2, "div", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "div", 13);
      \u0275\u0275template(23, NavbarComponent_Conditional_23_Template, 7, 2)(24, NavbarComponent_Conditional_24_Template, 4, 0);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("src", ctx.theme.activeIdentity().logo || "assets/camorasemfundo.png", \u0275\u0275sanitizeUrl);
      \u0275\u0275advance(10);
      \u0275\u0275classProp("open", ctx.menuOpen());
      \u0275\u0275advance();
      \u0275\u0275property("routerLinkActiveOptions", \u0275\u0275pureFunction0(9, _c0));
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.auth.isCreator() ? 20 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.auth.userRole() === "ROLE_USER" ? 21 : -1);
      \u0275\u0275advance();
      \u0275\u0275classProp("open", ctx.menuOpen());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.auth.isLoggedIn() ? 23 : 24);
    }
  }, dependencies: [CommonModule, RouterLink, RouterLinkActive], styles: ["\n\n.camora-navbar[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  z-index: 900;\n  background:\n    linear-gradient(\n      90deg,\n      var(--camora-primary) 0%,\n      var(--camora-secondary) 100%);\n  color: #fff;\n  box-shadow: 0 8px 24px rgba(27, 10, 69, 0.24);\n  border-bottom: 3px solid var(--camora-accent);\n}\n.nav-inner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  min-height: 74px;\n  flex-wrap: wrap;\n  padding: 10px 0;\n}\n.brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.brand-logo[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  object-fit: cover;\n  background: rgba(255, 255, 255, 0.14);\n  padding: 2px;\n}\n.brand-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.brand-title[_ngcontent-%COMP%] {\n  font-size: 1.9rem;\n  letter-spacing: 0.08em;\n  line-height: 0.95;\n}\n.brand-sub[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  opacity: 0.85;\n  letter-spacing: 0.04em;\n}\n.nav-links[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.nav-links[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%], \n.nav-links[_ngcontent-%COMP%]   .notif-btn[_ngcontent-%COMP%] {\n  padding: 8px 14px;\n  border-radius: 999px;\n  font-size: 0.9rem;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.88);\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  transition: background-color 0.16s ease, color 0.16s ease;\n}\n.nav-links[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%]:hover, \n.nav-links[_ngcontent-%COMP%]    > a.active[_ngcontent-%COMP%], \n.nav-links[_ngcontent-%COMP%]   .notif-btn[_ngcontent-%COMP%]:hover, \n.nav-links[_ngcontent-%COMP%]   .notif-btn.active[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.18);\n  color: #fff;\n}\n.nav-links[_ngcontent-%COMP%]    > a.active[_ngcontent-%COMP%], \n.nav-links[_ngcontent-%COMP%]   .notif-btn.active[_ngcontent-%COMP%] {\n  box-shadow: inset 0 -2px 0 var(--camora-accent);\n}\n.nav-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.user-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: rgba(0, 0, 0, 0.22);\n  padding: 5px 12px 5px 6px;\n  border-radius: 999px;\n  font-size: 0.84rem;\n}\n.role-tag[_ngcontent-%COMP%] {\n  background: var(--camora-accent);\n  color: #fff;\n  padding: 2px 9px;\n  border-radius: 999px;\n  font-weight: 700;\n  font-size: 0.74rem;\n  text-transform: uppercase;\n}\n.user-name[_ngcontent-%COMP%] {\n  max-width: 150px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-weight: 600;\n}\n.notif-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n}\n.notif-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.notif-count[_ngcontent-%COMP%] {\n  background: #D1105A;\n  color: #fff;\n  border-radius: 999px;\n  font-size: 0.72rem;\n  padding: 1px 7px;\n  font-weight: 700;\n}\n.notif-dropdown[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 0;\n  top: 46px;\n  width: 340px;\n  max-height: 380px;\n  overflow-y: auto;\n  color: var(--text-main);\n  padding: 14px;\n  z-index: 950;\n}\n.notif-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 10px;\n  border-bottom: 1px solid var(--border-color);\n  margin-bottom: 10px;\n}\n.link-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: var(--camora-primary);\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.notif-empty[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 0.86rem;\n  margin: 12px 0;\n}\n.notif-item[_ngcontent-%COMP%] {\n  padding: 10px;\n  border-radius: 10px;\n  margin-bottom: 6px;\n  background: #FAFAFF;\n  border: 1px solid var(--border-color);\n}\n.notif-item.unread[_ngcontent-%COMP%] {\n  border-left: 4px solid var(--camora-accent);\n  background: #FFF9F0;\n}\n.notif-item[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.86rem;\n  color: var(--camora-primary);\n}\n.notif-item[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 0.82rem;\n  color: var(--text-muted);\n}\n.hamburger[_ngcontent-%COMP%] {\n  display: none;\n  flex-direction: column;\n  gap: 5px;\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  padding: 6px;\n}\n.hamburger[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 3px;\n  background: #fff;\n  border-radius: 3px;\n}\n@media (max-width: 960px) {\n  .hamburger[_ngcontent-%COMP%] {\n    display: flex;\n  }\n  .nav-links[_ngcontent-%COMP%], \n   .nav-actions[_ngcontent-%COMP%] {\n    display: none;\n    width: 100%;\n    flex-direction: column;\n    align-items: flex-start;\n    padding-top: 8px;\n  }\n  .nav-links.open[_ngcontent-%COMP%], \n   .nav-actions.open[_ngcontent-%COMP%] {\n    display: flex;\n  }\n}\n/*# sourceMappingURL=navbar.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NavbarComponent, [{
    type: Component,
    args: [{ selector: "app-navbar", standalone: true, imports: [CommonModule, RouterLink, RouterLinkActive], template: `<header class="camora-navbar">\r
  <div class="container nav-inner">\r
    <a routerLink="/" class="brand" (click)="menuOpen.set(false)">\r
      <img\r
        [src]="theme.activeIdentity().logo || 'assets/camorasemfundo.png'"\r
        alt="Camora Camale\xE3o"\r
        class="brand-logo"\r
      />\r
      <div class="brand-text">\r
        <span class="font-display brand-title">CAMORA</span>\r
        <span class="brand-sub">Eventos & A\xE7\xF5es Sociais</span>\r
      </div>\r
    </a>\r
\r
    <button class="hamburger" type="button" (click)="menuOpen.set(!menuOpen())" aria-label="Alternar menu">\r
      <span></span><span></span><span></span>\r
    </button>\r
\r
    <nav class="nav-links" [class.open]="menuOpen()">\r
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" (click)="menuOpen.set(false)">In\xEDcio</a>\r
      <a routerLink="/eventos" routerLinkActive="active" (click)="menuOpen.set(false)">Eventos</a>\r
      <a routerLink="/ongs" routerLinkActive="active" (click)="menuOpen.set(false)">ONGs</a>\r
\r
      @if (auth.isCreator()) {\r
        <a routerLink="/area-criador" routerLinkActive="active" (click)="menuOpen.set(false)">\xC1rea do Criador</a>\r
        <a routerLink="/identidade-visual" routerLinkActive="active" (click)="menuOpen.set(false)">White-Label</a>\r
        <a routerLink="/perfil-produtor" routerLinkActive="active" (click)="menuOpen.set(false)">Meu Perfil</a>\r
      }\r
\r
      @if (auth.userRole() === 'ROLE_USER') {\r
        <div class="notif-wrapper">\r
          <button type="button" class="notif-btn" (click)="toggleNotif()">\r
            Avisos\r
            @if (naoLidas() > 0) {\r
              <span class="notif-count">{{ naoLidas() }}</span>\r
            }\r
          </button>\r
\r
          @if (notifOpen()) {\r
            <div class="notif-dropdown surface-card">\r
              <div class="notif-header">\r
                <strong>Notifica\xE7\xF5es</strong>\r
                @if (naoLidas() > 0) {\r
                  <button type="button" class="link-btn" (click)="marcarTodas()">Marcar todas como lidas</button>\r
                }\r
              </div>\r
              @if (notificacoes().length === 0) {\r
                <p class="notif-empty">Nenhuma atualiza\xE7\xE3o nos eventos salvos at\xE9 o momento.</p>\r
              } @else {\r
                @for (n of notificacoes(); track n.id) {\r
                  <div class="notif-item" [class.unread]="!n.lida" (click)="marcarLida(n)">\r
                    <a [routerLink]="['/eventos', n.eventoId]" (click)="notifOpen.set(false)">\r
                      <strong>{{ n.eventoNome }}</strong>\r
                      <p>{{ n.mensagem }}</p>\r
                    </a>\r
                  </div>\r
                }\r
              }\r
            </div>\r
          }\r
        </div>\r
      }\r
    </nav>\r
\r
    <div class="nav-actions" [class.open]="menuOpen()">\r
      @if (auth.isLoggedIn()) {\r
        <div class="user-pill">\r
          <span class="role-tag">{{ roleBadge() }}</span>\r
          <span class="user-name">{{ auth.currentUser()?.nome }}</span>\r
        </div>\r
        <button type="button" class="btn btn-ghost btn-sm" (click)="logout()">Sair</button>\r
      } @else {\r
        <a routerLink="/login" class="btn btn-ghost btn-sm" (click)="menuOpen.set(false)">Entrar</a>\r
        <a routerLink="/cadastro" class="btn btn-accent btn-sm" (click)="menuOpen.set(false)">Cadastrar</a>\r
      }\r
    </div>\r
  </div>\r
</header>\r
`, styles: ["/* src/app/components/navbar/navbar.component.scss */\n.camora-navbar {\n  position: sticky;\n  top: 0;\n  z-index: 900;\n  background:\n    linear-gradient(\n      90deg,\n      var(--camora-primary) 0%,\n      var(--camora-secondary) 100%);\n  color: #fff;\n  box-shadow: 0 8px 24px rgba(27, 10, 69, 0.24);\n  border-bottom: 3px solid var(--camora-accent);\n}\n.nav-inner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  min-height: 74px;\n  flex-wrap: wrap;\n  padding: 10px 0;\n}\n.brand {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.brand-logo {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  object-fit: cover;\n  background: rgba(255, 255, 255, 0.14);\n  padding: 2px;\n}\n.brand-text {\n  display: flex;\n  flex-direction: column;\n}\n.brand-title {\n  font-size: 1.9rem;\n  letter-spacing: 0.08em;\n  line-height: 0.95;\n}\n.brand-sub {\n  font-size: 0.72rem;\n  opacity: 0.85;\n  letter-spacing: 0.04em;\n}\n.nav-links {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.nav-links > a,\n.nav-links .notif-btn {\n  padding: 8px 14px;\n  border-radius: 999px;\n  font-size: 0.9rem;\n  font-weight: 600;\n  color: rgba(255, 255, 255, 0.88);\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  transition: background-color 0.16s ease, color 0.16s ease;\n}\n.nav-links > a:hover,\n.nav-links > a.active,\n.nav-links .notif-btn:hover,\n.nav-links .notif-btn.active {\n  background: rgba(255, 255, 255, 0.18);\n  color: #fff;\n}\n.nav-links > a.active,\n.nav-links .notif-btn.active {\n  box-shadow: inset 0 -2px 0 var(--camora-accent);\n}\n.nav-actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.user-pill {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: rgba(0, 0, 0, 0.22);\n  padding: 5px 12px 5px 6px;\n  border-radius: 999px;\n  font-size: 0.84rem;\n}\n.role-tag {\n  background: var(--camora-accent);\n  color: #fff;\n  padding: 2px 9px;\n  border-radius: 999px;\n  font-weight: 700;\n  font-size: 0.74rem;\n  text-transform: uppercase;\n}\n.user-name {\n  max-width: 150px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-weight: 600;\n}\n.notif-wrapper {\n  position: relative;\n}\n.notif-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.notif-count {\n  background: #D1105A;\n  color: #fff;\n  border-radius: 999px;\n  font-size: 0.72rem;\n  padding: 1px 7px;\n  font-weight: 700;\n}\n.notif-dropdown {\n  position: absolute;\n  right: 0;\n  top: 46px;\n  width: 340px;\n  max-height: 380px;\n  overflow-y: auto;\n  color: var(--text-main);\n  padding: 14px;\n  z-index: 950;\n}\n.notif-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 10px;\n  border-bottom: 1px solid var(--border-color);\n  margin-bottom: 10px;\n}\n.link-btn {\n  background: none;\n  border: none;\n  color: var(--camora-primary);\n  font-size: 0.78rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n.notif-empty {\n  color: var(--text-muted);\n  font-size: 0.86rem;\n  margin: 12px 0;\n}\n.notif-item {\n  padding: 10px;\n  border-radius: 10px;\n  margin-bottom: 6px;\n  background: #FAFAFF;\n  border: 1px solid var(--border-color);\n}\n.notif-item.unread {\n  border-left: 4px solid var(--camora-accent);\n  background: #FFF9F0;\n}\n.notif-item strong {\n  display: block;\n  font-size: 0.86rem;\n  color: var(--camora-primary);\n}\n.notif-item p {\n  margin: 4px 0 0;\n  font-size: 0.82rem;\n  color: var(--text-muted);\n}\n.hamburger {\n  display: none;\n  flex-direction: column;\n  gap: 5px;\n  background: transparent;\n  border: none;\n  cursor: pointer;\n  padding: 6px;\n}\n.hamburger span {\n  width: 24px;\n  height: 3px;\n  background: #fff;\n  border-radius: 3px;\n}\n@media (max-width: 960px) {\n  .hamburger {\n    display: flex;\n  }\n  .nav-links,\n  .nav-actions {\n    display: none;\n    width: 100%;\n    flex-direction: column;\n    align-items: flex-start;\n    padding-top: 8px;\n  }\n  .nav-links.open,\n  .nav-actions.open {\n    display: flex;\n  }\n}\n/*# sourceMappingURL=navbar.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NavbarComponent, { className: "NavbarComponent", filePath: "src/app/components/navbar/navbar.component.ts", lineNumber: 16 });
})();

// src/app/components/footer/footer.component.ts
var FooterComponent = class _FooterComponent {
  static \u0275fac = function FooterComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _FooterComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _FooterComponent, selectors: [["app-footer"]], decls: 37, vars: 0, consts: [[1, "camora-footer"], [1, "container", "footer-grid"], [1, "footer-brand"], [1, "brand-row"], ["src", "assets/camorasemfundo.png", "alt", "Mascote Camale\xE3o Camora", "width", "42", "height", "42"], [1, "font-display", "brand-name"], [1, "footer-col"], ["routerLink", "/eventos"], ["routerLink", "/ongs"], ["routerLink", "/cadastro"], ["routerLink", "/area-criador"], ["routerLink", "/identidade-visual"], ["routerLink", "/perfil-produtor"], [1, "footer-bottom"], [1, "container", "bottom-inner"], [1, "palette-dots"], [2, "background", "#471CA8"], [2, "background", "#884AB2"], [2, "background", "#FF930A"], [2, "background", "#F24B04"], [2, "background", "#D1105A"]], template: function FooterComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "footer", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
      \u0275\u0275element(4, "img", 4);
      \u0275\u0275elementStart(5, "span", 5);
      \u0275\u0275text(6, "CAMORA");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8, " Diferentes cores, formas e experi\xEAncias em constante descoberta. Conectando p\xFAblico, produtores independentes e ONGs em um \xFAnico ecossistema. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 6)(10, "h4");
      \u0275\u0275text(11, "Explorar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "a", 7);
      \u0275\u0275text(13, "Vitrine de Eventos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "a", 8);
      \u0275\u0275text(15, "ONGs & A\xE7\xF5es Sociais");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "a", 9);
      \u0275\u0275text(17, "Criar Conta");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "div", 6)(19, "h4");
      \u0275\u0275text(20, "Organizadores");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "a", 10);
      \u0275\u0275text(22, "\xC1rea do Criador");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "a", 11);
      \u0275\u0275text(24, "Identidade Visual");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "a", 12);
      \u0275\u0275text(26, "Perfil da Organiza\xE7\xE3o");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(27, "div", 13)(28, "div", 14)(29, "span");
      \u0275\u0275text(30, "Camora \xA9 2026 \u2014 Descoberta, Divulga\xE7\xE3o e Organiza\xE7\xE3o de Eventos e A\xE7\xF5es Sociais");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(31, "span", 15);
      \u0275\u0275element(32, "i", 16)(33, "i", 17)(34, "i", 18)(35, "i", 19)(36, "i", 20);
      \u0275\u0275elementEnd()()()();
    }
  }, dependencies: [RouterLink], styles: ["\n\n.camora-footer[_ngcontent-%COMP%] {\n  background: #1B0A45;\n  color: rgba(255, 255, 255, 0.88);\n  margin-top: 72px;\n  border-top: 4px solid var(--camora-accent);\n}\n.footer-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 2fr 1fr 1fr;\n  gap: 32px;\n  padding: 48px 0 36px;\n}\n@media (max-width: 768px) {\n  .footer-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.brand-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 12px;\n}\n.brand-name[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  color: #fff;\n  letter-spacing: 0.08em;\n}\n.footer-brand[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  max-width: 420px;\n  color: rgba(255, 255, 255, 0.72);\n  font-size: 0.92rem;\n}\n.footer-col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n}\n.footer-col[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 0.9rem;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #FFBE0B;\n}\n.footer-col[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, 0.78);\n  font-size: 0.92rem;\n  transition: color 0.15s ease;\n}\n.footer-col[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: #FF930A;\n}\n.footer-bottom[_ngcontent-%COMP%] {\n  background: rgba(0, 0, 0, 0.24);\n  padding: 16px 0;\n  font-size: 0.83rem;\n  color: rgba(255, 255, 255, 0.65);\n}\n.bottom-inner[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.palette-dots[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n}\n.palette-dots[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: inline-block;\n  width: 11px;\n  height: 11px;\n  border-radius: 50%;\n}\n/*# sourceMappingURL=footer.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FooterComponent, [{
    type: Component,
    args: [{ selector: "app-footer", standalone: true, imports: [RouterLink], template: `
    <footer class="camora-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <div class="brand-row">
            <img src="assets/camorasemfundo.png" alt="Mascote Camale\xE3o Camora" width="42" height="42">
            <span class="font-display brand-name">CAMORA</span>
          </div>
          <p>
            Diferentes cores, formas e experi\xEAncias em constante descoberta.
            Conectando p\xFAblico, produtores independentes e ONGs em um \xFAnico ecossistema.
          </p>
        </div>

        <div class="footer-col">
          <h4>Explorar</h4>
          <a routerLink="/eventos">Vitrine de Eventos</a>
          <a routerLink="/ongs">ONGs & A\xE7\xF5es Sociais</a>
          <a routerLink="/cadastro">Criar Conta</a>
        </div>

        <div class="footer-col">
          <h4>Organizadores</h4>
          <a routerLink="/area-criador">\xC1rea do Criador</a>
          <a routerLink="/identidade-visual">Identidade Visual</a>
          <a routerLink="/perfil-produtor">Perfil da Organiza\xE7\xE3o</a>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container bottom-inner">
          <span>Camora &copy; 2026 \u2014 Descoberta, Divulga\xE7\xE3o e Organiza\xE7\xE3o de Eventos e A\xE7\xF5es Sociais</span>
          <span class="palette-dots">
            <i style="background:#471CA8"></i>
            <i style="background:#884AB2"></i>
            <i style="background:#FF930A"></i>
            <i style="background:#F24B04"></i>
            <i style="background:#D1105A"></i>
          </span>
        </div>
      </div>
    </footer>
  `, styles: ["/* angular:styles/component:scss;daa6849c653407790b272bb8279fe8b0f7b5142a45757a531463d5dad43d5bdd;C:/Users/35T2/Documents/Lucas/aaaa/TCC/web/src/app/components/footer/footer.component.ts */\n.camora-footer {\n  background: #1B0A45;\n  color: rgba(255, 255, 255, 0.88);\n  margin-top: 72px;\n  border-top: 4px solid var(--camora-accent);\n}\n.footer-grid {\n  display: grid;\n  grid-template-columns: 2fr 1fr 1fr;\n  gap: 32px;\n  padding: 48px 0 36px;\n}\n@media (max-width: 768px) {\n  .footer-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.brand-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 12px;\n}\n.brand-name {\n  font-size: 2rem;\n  color: #fff;\n  letter-spacing: 0.08em;\n}\n.footer-brand p {\n  margin: 0;\n  max-width: 420px;\n  color: rgba(255, 255, 255, 0.72);\n  font-size: 0.92rem;\n}\n.footer-col {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n}\n.footer-col h4 {\n  margin: 0 0 6px;\n  font-size: 0.9rem;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #FFBE0B;\n}\n.footer-col a {\n  color: rgba(255, 255, 255, 0.78);\n  font-size: 0.92rem;\n  transition: color 0.15s ease;\n}\n.footer-col a:hover {\n  color: #FF930A;\n}\n.footer-bottom {\n  background: rgba(0, 0, 0, 0.24);\n  padding: 16px 0;\n  font-size: 0.83rem;\n  color: rgba(255, 255, 255, 0.65);\n}\n.bottom-inner {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.palette-dots {\n  display: flex;\n  gap: 6px;\n}\n.palette-dots i {\n  display: inline-block;\n  width: 11px;\n  height: 11px;\n  border-radius: 50%;\n}\n/*# sourceMappingURL=footer.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(FooterComponent, { className: "FooterComponent", filePath: "src/app/components/footer/footer.component.ts", lineNumber: 129 });
})();

// src/app/components/toast/toast.component.ts
var _forTrack02 = ($index, $item) => $item.id;
function ToastComponent_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275listener("click", function ToastComponent_For_2_Template_div_click_0_listener() {
      const toast_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.toastService.dismiss(toast_r2.id));
    });
    \u0275\u0275element(1, "span", 3);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const toast_r2 = ctx.$implicit;
    \u0275\u0275classMap("toast-" + toast_r2.type);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(toast_r2.text);
  }
}
var ToastComponent = class _ToastComponent {
  toastService = inject(ToastService);
  static \u0275fac = function ToastComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToastComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ToastComponent, selectors: [["app-toast"]], decls: 3, vars: 0, consts: [["aria-live", "polite", 1, "toast-stack"], [1, "toast-item", 3, "class"], [1, "toast-item", 3, "click"], [1, "toast-dot"]], template: function ToastComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275repeaterCreate(1, ToastComponent_For_2_Template, 4, 3, "div", 1, _forTrack02);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.toastService.toasts());
    }
  }, dependencies: [CommonModule], styles: ["\n\n.toast-stack[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 24px;\n  right: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  z-index: 2000;\n  max-width: 380px;\n}\n.toast-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 13px 18px;\n  border-radius: 14px;\n  color: #fff;\n  font-weight: 500;\n  font-size: 0.9rem;\n  cursor: pointer;\n  box-shadow: 0 12px 28px rgba(26, 18, 48, 0.28);\n  animation: _ngcontent-%COMP%_slideIn 0.2s ease-out;\n}\n.toast-success[_ngcontent-%COMP%] {\n  background: #15803D;\n}\n.toast-error[_ngcontent-%COMP%] {\n  background: #B91C1C;\n}\n.toast-info[_ngcontent-%COMP%] {\n  background: #471CA8;\n}\n.toast-dot[_ngcontent-%COMP%] {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  background: #FFBE0B;\n  flex-shrink: 0;\n}\n@keyframes _ngcontent-%COMP%_slideIn {\n  from {\n    opacity: 0;\n    transform: translateX(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n/*# sourceMappingURL=toast.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToastComponent, [{
    type: Component,
    args: [{ selector: "app-toast", standalone: true, imports: [CommonModule], template: `
    <div class="toast-stack" aria-live="polite">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast-item" [class]="'toast-' + toast.type" (click)="toastService.dismiss(toast.id)">
          <span class="toast-dot"></span>
          <span>{{ toast.text }}</span>
        </div>
      }
    </div>
  `, styles: ["/* angular:styles/component:scss;935b2befea0444755f2ef0095abdb96f4e1cc66cf9e2f36660db5228a8798240;C:/Users/35T2/Documents/Lucas/aaaa/TCC/web/src/app/components/toast/toast.component.ts */\n.toast-stack {\n  position: fixed;\n  bottom: 24px;\n  right: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  z-index: 2000;\n  max-width: 380px;\n}\n.toast-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 13px 18px;\n  border-radius: 14px;\n  color: #fff;\n  font-weight: 500;\n  font-size: 0.9rem;\n  cursor: pointer;\n  box-shadow: 0 12px 28px rgba(26, 18, 48, 0.28);\n  animation: slideIn 0.2s ease-out;\n}\n.toast-success {\n  background: #15803D;\n}\n.toast-error {\n  background: #B91C1C;\n}\n.toast-info {\n  background: #471CA8;\n}\n.toast-dot {\n  width: 9px;\n  height: 9px;\n  border-radius: 50%;\n  background: #FFBE0B;\n  flex-shrink: 0;\n}\n@keyframes slideIn {\n  from {\n    opacity: 0;\n    transform: translateX(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateX(0);\n  }\n}\n/*# sourceMappingURL=toast.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ToastComponent, { className: "ToastComponent", filePath: "src/app/components/toast/toast.component.ts", lineNumber: 59 });
})();

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 5, vars: 0, consts: [[1, "main-shell"]], template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-navbar");
      \u0275\u0275elementStart(1, "main", 0);
      \u0275\u0275element(2, "router-outlet");
      \u0275\u0275elementEnd();
      \u0275\u0275element(3, "app-footer")(4, "app-toast");
    }
  }, dependencies: [RouterOutlet, NavbarComponent, FooterComponent, ToastComponent], styles: ["\n\n.main-shell[_ngcontent-%COMP%] {\n  min-height: calc(100vh - 280px);\n}\n/*# sourceMappingURL=app.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", standalone: true, imports: [RouterOutlet, NavbarComponent, FooterComponent, ToastComponent], template: `
    <app-navbar></app-navbar>
    <main class="main-shell">
      <router-outlet></router-outlet>
    </main>
    <app-footer></app-footer>
    <app-toast></app-toast>
  `, styles: ["/* angular:styles/component:scss;95afe3c8b7bddfd1ef5f9ef14a573023df15dbd856af67e010c63765b9854627;C:/Users/35T2/Documents/Lucas/aaaa/TCC/web/src/app/app.component.ts */\n.main-shell {\n  min-height: calc(100vh - 280px);\n}\n/*# sourceMappingURL=app.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.component.ts", lineNumber: 25 });
})();

// src/app/routes/auth.guards.ts
var creatorGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const toast = inject(ToastService);
  if (!auth.isLoggedIn()) {
    return router.createUrlTree(["/login"]);
  }
  if (!auth.isCreator()) {
    toast.error("Acesso restrito a Produtores e ONGs.");
    return router.createUrlTree(["/eventos"]);
  }
  return true;
};
var guestGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.isLoggedIn())
    return true;
  return auth.isCreator() ? router.createUrlTree(["/area-criador"]) : router.createUrlTree(["/eventos"]);
};

// src/app/routes/app.routes.ts
var APP_ROUTES = [
  {
    path: "",
    loadComponent: () => import("./chunk-YF7QDHYT.js").then((m) => m.HomePage)
  },
  {
    path: "login",
    canActivate: [guestGuard],
    loadComponent: () => import("./chunk-2AXXJ6FL.js").then((m) => m.LoginPage)
  },
  {
    path: "cadastro",
    canActivate: [guestGuard],
    loadComponent: () => import("./chunk-4K5FJPNH.js").then((m) => m.CadastroPage)
  },
  {
    path: "eventos",
    loadComponent: () => import("./chunk-S5IV6DY7.js").then((m) => m.EventosPage)
  },
  {
    path: "eventos/:id",
    loadComponent: () => import("./chunk-UQBPM277.js").then((m) => m.DetalhesEventoPage)
  },
  {
    path: "ongs",
    loadComponent: () => import("./chunk-6PVLHBB5.js").then((m) => m.OngsPage)
  },
  {
    path: "area-criador",
    canActivate: [creatorGuard],
    loadComponent: () => import("./chunk-3H47XOYO.js").then((m) => m.AreaCriadorPage)
  },
  {
    path: "perfil-produtor",
    canActivate: [creatorGuard],
    loadComponent: () => import("./chunk-6FJSOBKL.js").then((m) => m.PerfilProdutorPage)
  },
  {
    path: "produtores/:id",
    loadComponent: () => import("./chunk-6FJSOBKL.js").then((m) => m.PerfilProdutorPage)
  },
  {
    path: "identidade-visual",
    canActivate: [creatorGuard],
    loadComponent: () => import("./chunk-KY6DSDQS.js").then((m) => m.IdentidadeVisualPage)
  },
  {
    path: "**",
    redirectTo: ""
  }
];

// src/app/services/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();
  if (token) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(authReq);
  }
  return next(req);
};

// src/main.ts
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(APP_ROUTES, withInMemoryScrolling({ scrollPositionRestoration: "top" })),
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
}).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map
