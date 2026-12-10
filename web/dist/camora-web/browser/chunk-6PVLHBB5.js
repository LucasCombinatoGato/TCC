import {
  OngCardComponent
} from "./chunk-FBOHAK3S.js";
import {
  EventoCardComponent
} from "./chunk-4QN46LHP.js";
import {
  OngService
} from "./chunk-CYA4GOUV.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-WXOF6UBS.js";
import {
  EventoService
} from "./chunk-CO56TYZG.js";
import {
  ActivatedRoute,
  CommonModule,
  Component,
  ThemeService,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-OECZ42HB.js";

// src/app/pages/ongs/ongs.page.ts
var _forTrack0 = ($index, $item) => $item.id;
function OngsPage_Conditional_0_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "span", 9);
    \u0275\u0275text(2, " Carregando ONGs...");
    \u0275\u0275elementEnd();
  }
}
function OngsPage_Conditional_0_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "h3");
    \u0275\u0275text(2, "Nenhuma ONG encontrada");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Cadastre uma organiza\xE7\xE3o social ou ajuste os termos de busca.");
    \u0275\u0275elementEnd()();
  }
}
function OngsPage_Conditional_0_Conditional_11_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-ong-card", 11);
    \u0275\u0275listener("selecionar", function OngsPage_Conditional_0_Conditional_11_For_2_Template_app_ong_card_selecionar_0_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.selecionarOng($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ong_r4 = ctx.$implicit;
    \u0275\u0275property("ong", ong_r4);
  }
}
function OngsPage_Conditional_0_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, OngsPage_Conditional_0_Conditional_11_For_2_Template, 1, 1, "app-ong-card", 10, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.ongsFiltradas());
  }
}
function OngsPage_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
    \u0275\u0275text(3, "ONGs & Organiza\xE7\xF5es Parceiras");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p");
    \u0275\u0275text(5, "Conhe\xE7a institui\xE7\xF5es que transformam comunidades por meio de a\xE7\xF5es sociais, voluntariado e campanhas.");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(6, "section", 3)(7, "div", 4)(8, "input", 5);
    \u0275\u0275twoWayListener("ngModelChange", function OngsPage_Conditional_0_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.termoBusca, $event) || (ctx_r1.termoBusca = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, OngsPage_Conditional_0_Conditional_9_Template, 3, 0, "div", 6)(10, OngsPage_Conditional_0_Conditional_10_Template, 5, 0, "div", 7)(11, OngsPage_Conditional_0_Conditional_11_Template, 3, 0, "div", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.termoBusca);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loading() ? 9 : ctx_r1.ongsFiltradas().length === 0 ? 10 : 11);
  }
}
function OngsPage_Conditional_1_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "span", 9);
    \u0275\u0275text(2, " Carregando a\xE7\xF5es sociais...");
    \u0275\u0275elementEnd();
  }
}
function OngsPage_Conditional_1_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7)(1, "h3");
    \u0275\u0275text(2, "Nenhuma a\xE7\xE3o publicada no momento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Esta organiza\xE7\xE3o ainda n\xE3o publicou campanhas ou eventos ativos.");
    \u0275\u0275elementEnd()();
  }
}
function OngsPage_Conditional_1_Conditional_40_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-evento-card", 20);
  }
  if (rf & 2) {
    const acao_r6 = ctx.$implicit;
    \u0275\u0275property("evento", acao_r6);
  }
}
function OngsPage_Conditional_1_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275repeaterCreate(1, OngsPage_Conditional_1_Conditional_40_For_2_Template, 1, 1, "app-evento-card", 20, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.acoesOng());
  }
}
function OngsPage_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "section", 0)(2, "div", 12)(3, "div", 13);
    \u0275\u0275element(4, "img", 14);
    \u0275\u0275elementStart(5, "div")(6, "span", 15);
    \u0275\u0275text(7, "P\xE1gina Institucional ONG");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "h1", 2);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(12, "button", 16);
    \u0275\u0275listener("click", function OngsPage_Conditional_1_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.voltarLista());
    });
    \u0275\u0275text(13, "Voltar para todas as ONGs");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "section", 17)(15, "div", 18)(16, "div")(17, "strong");
    \u0275\u0275text(18, "CNPJ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "span");
    \u0275\u0275text(20);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div")(22, "strong");
    \u0275\u0275text(23, "Localiza\xE7\xE3o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "span");
    \u0275\u0275text(25);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(26, "div")(27, "strong");
    \u0275\u0275text(28, "Contato");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "span");
    \u0275\u0275text(30);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div")(32, "strong");
    \u0275\u0275text(33, "Redes / Site");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "span");
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(36, "h2", 19);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275template(38, OngsPage_Conditional_1_Conditional_38_Template, 3, 0, "div", 6)(39, OngsPage_Conditional_1_Conditional_39_Template, 5, 0, "div", 7)(40, OngsPage_Conditional_1_Conditional_40_Template, 3, 0, "div", 8);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    const ong_r7 = ctx_r1.ongSelecionada();
    \u0275\u0275advance(4);
    \u0275\u0275property("src", (ong_r7.identidadeVisual == null ? null : ong_r7.identidadeVisual.logo) || "assets/camora-chameleon.svg", \u0275\u0275sanitizeUrl)("alt", ong_r7.nome);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ong_r7.nome);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ong_r7.descricao || "Organiza\xE7\xE3o parceira da plataforma Camora.");
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ong_r7.cnpj);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", (ong_r7.local == null ? null : ong_r7.local.cidade) || "N\xE3o informada", "", (ong_r7.local == null ? null : ong_r7.local.uf) ? " / " + (ong_r7.local == null ? null : ong_r7.local.uf) : "", "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate2("", (ong_r7.dadosContato == null ? null : ong_r7.dadosContato.email) || ong_r7.email, " ", (ong_r7.dadosContato == null ? null : ong_r7.dadosContato.telefone) ? "\u2022 " + (ong_r7.dadosContato == null ? null : ong_r7.dadosContato.telefone) : "", "");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate((ong_r7.dadosContato == null ? null : ong_r7.dadosContato.redesSociais) || (ong_r7.dadosContato == null ? null : ong_r7.dadosContato.site) || "N\xE3o informado");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("A\xE7\xF5es Sociais e Eventos de ", ong_r7.nome, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.loadingAcoes() ? 38 : ctx_r1.acoesOng().length === 0 ? 39 : 40);
  }
}
var OngsPage = class _OngsPage {
  ongService = inject(OngService);
  eventoService = inject(EventoService);
  theme = inject(ThemeService);
  route = inject(ActivatedRoute);
  loading = signal(true);
  ongs = signal([]);
  ongSelecionada = signal(null);
  acoesOng = signal([]);
  loadingAcoes = signal(false);
  termoBusca = "";
  ongsFiltradas = computed(() => {
    const q = this.termoBusca.trim().toLowerCase();
    if (!q)
      return this.ongs();
    return this.ongs().filter((o) => o.nome.toLowerCase().includes(q) || (o.descricao || "").toLowerCase().includes(q) || (o.local?.cidade || "").toLowerCase().includes(q));
  });
  ngOnInit() {
    this.theme.resetToDefault();
    this.ongService.listarTodas().subscribe({
      next: (list) => {
        this.ongs.set(list);
        this.loading.set(false);
        const ongId = Number(this.route.snapshot.queryParamMap.get("ongId"));
        if (ongId) {
          const found = list.find((o) => o.id === ongId);
          if (found)
            this.selecionarOng(found);
        }
      },
      error: () => this.loading.set(false)
    });
  }
  ngOnDestroy() {
    this.theme.resetToDefault();
  }
  selecionarOng(ong) {
    this.ongSelecionada.set(ong);
    this.theme.applyIdentity(ong.identidadeVisual);
    this.loadingAcoes.set(true);
    this.eventoService.listarPublicos({ ongId: ong.id }).subscribe({
      next: (acoes) => {
        this.acoesOng.set(acoes);
        this.loadingAcoes.set(false);
      },
      error: () => this.loadingAcoes.set(false)
    });
  }
  voltarLista() {
    this.ongSelecionada.set(null);
    this.acoesOng.set([]);
    this.theme.resetToDefault();
  }
  static \u0275fac = function OngsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OngsPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OngsPage, selectors: [["app-ongs-page"]], decls: 2, vars: 1, consts: [[1, "page-banner"], [1, "container"], [1, "font-display"], [1, "container", "ongs-shell"], [1, "search-bar", "surface-card"], ["type", "text", "placeholder", "Filtrar ONGs por nome, causa ou cidade...", 3, "ngModelChange", "ngModel"], [1, "loader-bar"], [1, "empty-state"], [1, "cards-grid"], [1, "spinner"], [3, "ong"], [3, "selecionar", "ong"], [1, "container", "ong-hero-inner"], [1, "ong-identity-row"], [1, "ong-hero-logo", 3, "src", "alt"], [1, "badge", "banner-tag"], ["type", "button", 1, "btn", "btn-ghost", "btn-sm", 3, "click"], [1, "container", "ong-details"], [1, "info-strip", "surface-card"], [1, "font-display", "section-title"], [3, "evento"]], template: function OngsPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, OngsPage_Conditional_0_Template, 12, 2)(1, OngsPage_Conditional_1_Template, 41, 12);
    }
    if (rf & 2) {
      \u0275\u0275conditional(!ctx.ongSelecionada() ? 0 : 1);
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, OngCardComponent, EventoCardComponent], styles: ["\n\n.page-banner[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  padding: 42px 0;\n  border-bottom: 4px solid var(--camora-accent);\n}\n.page-banner[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.7rem;\n  margin: 8px 0 6px;\n}\n.page-banner[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  opacity: 0.9;\n}\n.banner-tag[_ngcontent-%COMP%] {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.ongs-shell[_ngcontent-%COMP%] {\n  margin-top: -22px;\n}\n.search-bar[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  margin-bottom: 24px;\n}\n.search-bar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  border: none;\n  outline: none;\n  font-size: 0.98rem;\n}\n.cards-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));\n  gap: 22px;\n}\n.ong-hero-inner[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.ong-identity-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n}\n.ong-hero-logo[_ngcontent-%COMP%] {\n  width: 78px;\n  height: 78px;\n  border-radius: 18px;\n  object-fit: cover;\n  background: rgba(255, 255, 255, 0.2);\n  padding: 4px;\n}\n.ong-details[_ngcontent-%COMP%] {\n  margin-top: 28px;\n}\n.info-strip[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 16px;\n  padding: 20px;\n  margin-bottom: 28px;\n}\n.info-strip[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.info-strip[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  text-transform: uppercase;\n  color: var(--camora-primary);\n}\n.info-strip[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.92rem;\n}\n.section-title[_ngcontent-%COMP%] {\n  font-size: 2.1rem;\n  color: var(--camora-primary);\n  margin-bottom: 18px;\n}\n/*# sourceMappingURL=ongs.page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OngsPage, [{
    type: Component,
    args: [{ selector: "app-ongs-page", standalone: true, imports: [CommonModule, FormsModule, OngCardComponent, EventoCardComponent], template: `@if (!ongSelecionada()) {\r
  <section class="page-banner">\r
    <div class="container">\r
      <h1 class="font-display">ONGs & Organiza\xE7\xF5es Parceiras</h1>\r
      <p>Conhe\xE7a institui\xE7\xF5es que transformam comunidades por meio de a\xE7\xF5es sociais, voluntariado e campanhas.</p>\r
    </div>\r
  </section>\r
\r
  <section class="container ongs-shell">\r
    <div class="search-bar surface-card">\r
      <input\r
        type="text"\r
        [(ngModel)]="termoBusca"\r
        placeholder="Filtrar ONGs por nome, causa ou cidade..."\r
      />\r
    </div>\r
\r
    @if (loading()) {\r
      <div class="loader-bar"><span class="spinner"></span> Carregando ONGs...</div>\r
    } @else if (ongsFiltradas().length === 0) {\r
      <div class="empty-state">\r
        <h3>Nenhuma ONG encontrada</h3>\r
        <p>Cadastre uma organiza\xE7\xE3o social ou ajuste os termos de busca.</p>\r
      </div>\r
    } @else {\r
      <div class="cards-grid">\r
        @for (ong of ongsFiltradas(); track ong.id) {\r
          <app-ong-card [ong]="ong" (selecionar)="selecionarOng($event)"></app-ong-card>\r
        }\r
      </div>\r
    }\r
  </section>\r
} @else {\r
  @let ong = ongSelecionada()!;\r
  <section class="page-banner">\r
    <div class="container ong-hero-inner">\r
      <div class="ong-identity-row">\r
        <img [src]="ong.identidadeVisual?.logo || 'assets/camora-chameleon.svg'" [alt]="ong.nome" class="ong-hero-logo" />\r
        <div>\r
          <span class="badge banner-tag">P\xE1gina Institucional ONG</span>\r
          <h1 class="font-display">{{ ong.nome }}</h1>\r
          <p>{{ ong.descricao || 'Organiza\xE7\xE3o parceira da plataforma Camora.' }}</p>\r
        </div>\r
      </div>\r
      <button type="button" class="btn btn-ghost btn-sm" (click)="voltarLista()">Voltar para todas as ONGs</button>\r
    </div>\r
  </section>\r
\r
  <section class="container ong-details">\r
    <div class="info-strip surface-card">\r
      <div>\r
        <strong>CNPJ</strong>\r
        <span>{{ ong.cnpj }}</span>\r
      </div>\r
      <div>\r
        <strong>Localiza\xE7\xE3o</strong>\r
        <span>{{ ong.local?.cidade || 'N\xE3o informada' }}{{ ong.local?.uf ? ' / ' + ong.local?.uf : '' }}</span>\r
      </div>\r
      <div>\r
        <strong>Contato</strong>\r
        <span>{{ ong.dadosContato?.email || ong.email }} {{ ong.dadosContato?.telefone ? '\u2022 ' + ong.dadosContato?.telefone : '' }}</span>\r
      </div>\r
      <div>\r
        <strong>Redes / Site</strong>\r
        <span>{{ ong.dadosContato?.redesSociais || ong.dadosContato?.site || 'N\xE3o informado' }}</span>\r
      </div>\r
    </div>\r
\r
    <h2 class="font-display section-title">A\xE7\xF5es Sociais e Eventos de {{ ong.nome }}</h2>\r
\r
    @if (loadingAcoes()) {\r
      <div class="loader-bar"><span class="spinner"></span> Carregando a\xE7\xF5es sociais...</div>\r
    } @else if (acoesOng().length === 0) {\r
      <div class="empty-state">\r
        <h3>Nenhuma a\xE7\xE3o publicada no momento</h3>\r
        <p>Esta organiza\xE7\xE3o ainda n\xE3o publicou campanhas ou eventos ativos.</p>\r
      </div>\r
    } @else {\r
      <div class="cards-grid">\r
        @for (acao of acoesOng(); track acao.id) {\r
          <app-evento-card [evento]="acao"></app-evento-card>\r
        }\r
      </div>\r
    }\r
  </section>\r
}\r
`, styles: ["/* src/app/pages/ongs/ongs.page.scss */\n.page-banner {\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  padding: 42px 0;\n  border-bottom: 4px solid var(--camora-accent);\n}\n.page-banner h1 {\n  font-size: 2.7rem;\n  margin: 8px 0 6px;\n}\n.page-banner p {\n  margin: 0;\n  opacity: 0.9;\n}\n.banner-tag {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.ongs-shell {\n  margin-top: -22px;\n}\n.search-bar {\n  padding: 12px 16px;\n  margin-bottom: 24px;\n}\n.search-bar input {\n  width: 100%;\n  border: none;\n  outline: none;\n  font-size: 0.98rem;\n}\n.cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));\n  gap: 22px;\n}\n.ong-hero-inner {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.ong-identity-row {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n}\n.ong-hero-logo {\n  width: 78px;\n  height: 78px;\n  border-radius: 18px;\n  object-fit: cover;\n  background: rgba(255, 255, 255, 0.2);\n  padding: 4px;\n}\n.ong-details {\n  margin-top: 28px;\n}\n.info-strip {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 16px;\n  padding: 20px;\n  margin-bottom: 28px;\n}\n.info-strip div {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.info-strip div strong {\n  font-size: 0.78rem;\n  text-transform: uppercase;\n  color: var(--camora-primary);\n}\n.info-strip div span {\n  font-size: 0.92rem;\n}\n.section-title {\n  font-size: 2.1rem;\n  color: var(--camora-primary);\n  margin-bottom: 18px;\n}\n/*# sourceMappingURL=ongs.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OngsPage, { className: "OngsPage", filePath: "src/app/pages/ongs/ongs.page.ts", lineNumber: 19 });
})();
export {
  OngsPage
};
//# sourceMappingURL=chunk-6PVLHBB5.js.map
