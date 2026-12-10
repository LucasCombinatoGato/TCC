import {
  OngCardComponent
} from "./chunk-FBOHAK3S.js";
import {
  EventoCardComponent
} from "./chunk-4QN46LHP.js";
import {
  TematicaService
} from "./chunk-KFLX75LR.js";
import {
  OngService
} from "./chunk-CYA4GOUV.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-WXOF6UBS.js";
import {
  EventoService
} from "./chunk-CO56TYZG.js";
import {
  CommonModule,
  Component,
  Router,
  RouterLink,
  ThemeService,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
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
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-OECZ42HB.js";

// src/app/pages/home/home.page.ts
var _forTrack0 = ($index, $item) => $item.id;
function HomePage_For_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 22);
    \u0275\u0275listener("click", function HomePage_For_30_Template_button_click_0_listener() {
      const t_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.irParaTematica(t_r2.id));
    });
    \u0275\u0275element(1, "span", 23);
    \u0275\u0275elementStart(2, "div", 24)(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", t_r2.corHex || "#8338EC");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(t_r2.nome);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r2.descricao);
  }
}
function HomePage_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 19);
    \u0275\u0275element(1, "span", 25);
    \u0275\u0275text(2, " Carregando descobertas...");
    \u0275\u0275elementEnd();
  }
}
function HomePage_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "h3");
    \u0275\u0275text(2, "Nenhum evento publicado ainda");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Seja o primeiro produtor ou ONG a publicar um projeto na plataforma.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "a", 26);
    \u0275\u0275text(6, "Cadastrar organiza\xE7\xE3o");
    \u0275\u0275elementEnd()();
  }
}
function HomePage_Conditional_42_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-evento-card", 27);
  }
  if (rf & 2) {
    const evento_r4 = ctx.$implicit;
    \u0275\u0275property("evento", evento_r4);
  }
}
function HomePage_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275repeaterCreate(1, HomePage_Conditional_42_For_2_Template, 1, 1, "app-evento-card", 27, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.eventosDestaque());
  }
}
function HomePage_Conditional_43_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-ong-card", 30);
    \u0275\u0275listener("selecionar", function HomePage_Conditional_43_For_11_Template_app_ong_card_selecionar_0_listener($event) {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.irParaOng($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ong_r6 = ctx.$implicit;
    \u0275\u0275property("ong", ong_r6);
  }
}
function HomePage_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 13)(1, "div", 14)(2, "div")(3, "span", 15);
    \u0275\u0275text(4, "Impacto positivo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2", 3);
    \u0275\u0275text(6, "ONGs & Causas Parceiras");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "a", 28);
    \u0275\u0275text(8, "Conhecer todas as ONGs");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 21);
    \u0275\u0275repeaterCreate(10, HomePage_Conditional_43_For_11_Template, 1, 1, "app-ong-card", 29, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275repeater(ctx_r2.ongsDestaque());
  }
}
var HomePage = class _HomePage {
  eventoService = inject(EventoService);
  tematicaService = inject(TematicaService);
  ongService = inject(OngService);
  theme = inject(ThemeService);
  router = inject(Router);
  loading = signal(true);
  tematicas = signal([]);
  eventosDestaque = signal([]);
  ongsDestaque = signal([]);
  buscaRapida = "";
  ngOnInit() {
    this.theme.resetToDefault();
    this.tematicaService.listarTodas().subscribe({
      next: (list) => this.tematicas.set(list),
      error: () => {
      }
    });
    this.eventoService.listarPublicos().subscribe({
      next: (list) => {
        this.eventosDestaque.set(list.slice(0, 6));
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
    this.ongService.listarTodas().subscribe({
      next: (list) => this.ongsDestaque.set(list.slice(0, 3)),
      error: () => {
      }
    });
  }
  pesquisar() {
    this.router.navigate(["/eventos"], {
      queryParams: this.buscaRapida.trim() ? { q: this.buscaRapida.trim() } : {}
    });
  }
  irParaTematica(tematicaId) {
    this.router.navigate(["/eventos"], { queryParams: { tematicaId } });
  }
  irParaOng(ong) {
    this.router.navigate(["/ongs"], { queryParams: { ongId: ong.id } });
  }
  static \u0275fac = function HomePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HomePage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HomePage, selectors: [["app-home-page"]], decls: 44, vars: 3, consts: [[1, "hero"], [1, "container", "hero-grid"], [1, "hero-copy"], [1, "font-display"], [1, "hero-search", 3, "ngSubmit"], ["type", "text", "name", "buscaRapida", "placeholder", "Buscar shows, oficinas, a\xE7\xF5es sociais ou cidades...", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn", "btn-accent"], [1, "hero-cta"], ["routerLink", "/eventos", 1, "btn", "btn-ghost"], ["routerLink", "/cadastro", 1, "btn", "btn-magenta"], [1, "hero-mascot"], [1, "mascot-orb"], ["src", "assets/camorasemfundo.png", "alt", "Mascote Camale\xE3o Camora"], [1, "container", "section-block"], [1, "section-head"], [1, "eyebrow"], ["routerLink", "/eventos", 1, "btn", "btn-outline", "btn-sm"], [1, "tematicas-grid"], ["type", "button", 1, "tematica-pill", "surface-card"], [1, "loader-bar"], [1, "empty-state"], [1, "cards-grid"], ["type", "button", 1, "tematica-pill", "surface-card", 3, "click"], [1, "tematica-color"], [1, "tematica-text"], [1, "spinner"], ["routerLink", "/cadastro", 1, "btn", "btn-primary"], [3, "evento"], ["routerLink", "/ongs", 1, "btn", "btn-outline", "btn-sm"], [3, "ong"], [3, "selecionar", "ong"]], template: function HomePage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "h1", 3);
      \u0275\u0275text(4, " DIFERENTES CORES, FORMAS E EXPERI\xCANCIAS EM CONSTANTE DESCOBERTA ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6, " Conecte-se a eventos culturais, shows, oficinas, feiras e a\xE7\xF5es sociais de ONGs. Organize projetos com identidade visual pr\xF3pria e alcance quem realmente se interessa. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "form", 4);
      \u0275\u0275listener("ngSubmit", function HomePage_Template_form_ngSubmit_7_listener() {
        return ctx.pesquisar();
      });
      \u0275\u0275elementStart(8, "input", 5);
      \u0275\u0275twoWayListener("ngModelChange", function HomePage_Template_input_ngModelChange_8_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.buscaRapida, $event) || (ctx.buscaRapida = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "button", 6);
      \u0275\u0275text(10, "Explorar agora");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(11, "div", 7)(12, "a", 8);
      \u0275\u0275text(13, "Ver todos os eventos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "a", 9);
      \u0275\u0275text(15, "Sou Produtor ou ONG");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(16, "div", 10)(17, "div", 11);
      \u0275\u0275element(18, "img", 12);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(19, "section", 13)(20, "div", 14)(21, "div")(22, "span", 15);
      \u0275\u0275text(23, "Explore por afinidade");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "h2", 3);
      \u0275\u0275text(25, "Tem\xE1ticas em Destaque");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "a", 16);
      \u0275\u0275text(27, "Ver vitrine completa");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "div", 17);
      \u0275\u0275repeaterCreate(29, HomePage_For_30_Template, 7, 4, "button", 18, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(31, "section", 13)(32, "div", 14)(33, "div")(34, "span", 15);
      \u0275\u0275text(35, "Programa\xE7\xE3o ativa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "h2", 3);
      \u0275\u0275text(37, "Eventos e A\xE7\xF5es em Alta");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(38, "a", 16);
      \u0275\u0275text(39, "Filtrar eventos");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(40, HomePage_Conditional_40_Template, 3, 0, "div", 19)(41, HomePage_Conditional_41_Template, 7, 0, "div", 20)(42, HomePage_Conditional_42_Template, 3, 0, "div", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275template(43, HomePage_Conditional_43_Template, 12, 0, "section", 13);
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.buscaRapida);
      \u0275\u0275advance(21);
      \u0275\u0275repeater(ctx.tematicas());
      \u0275\u0275advance(11);
      \u0275\u0275conditional(ctx.loading() ? 40 : ctx.eventosDestaque().length === 0 ? 41 : 42);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.ongsDestaque().length > 0 ? 43 : -1);
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, RouterLink, EventoCardComponent, OngCardComponent], styles: ["\n\n.hero[_ngcontent-%COMP%] {\n  background:\n    radial-gradient(\n      circle at top right,\n      rgba(255, 147, 10, 0.28),\n      transparent 45%),\n    linear-gradient(\n      135deg,\n      #2F0F78 0%,\n      #471CA8 58%,\n      #884AB2 100%);\n  color: #fff;\n  padding: 64px 0 72px;\n  border-bottom: 5px solid var(--camora-accent);\n}\n.hero-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.35fr 1fr;\n  gap: 40px;\n  align-items: center;\n}\n@media (max-width: 900px) {\n  .hero-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.hero-pill[_ngcontent-%COMP%] {\n  background: rgba(255, 190, 11, 0.18);\n  border: 1px solid #FFBE0B;\n  color: #FFBE0B;\n  margin-bottom: 16px;\n}\n.hero-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: clamp(2.6rem, 5vw, 4.1rem);\n  margin-bottom: 16px;\n}\n.hero-copy[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 1.05rem;\n  color: rgba(255, 255, 255, 0.86);\n  max-width: 580px;\n  margin-bottom: 24px;\n}\n.hero-search[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  background: rgba(255, 255, 255, 0.14);\n  padding: 8px;\n  border-radius: 999px;\n  backdrop-filter: blur(8px);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  margin-bottom: 22px;\n}\n.hero-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  border: none;\n  background: transparent;\n  color: #fff;\n  padding: 8px 16px;\n  font-size: 0.96rem;\n  outline: none;\n}\n.hero-search[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: rgba(255, 255, 255, 0.72);\n}\n@media (max-width: 540px) {\n  .hero-search[_ngcontent-%COMP%] {\n    flex-direction: column;\n    border-radius: 20px;\n  }\n}\n.hero-cta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.hero-mascot[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 290px;\n}\n.mascot-orb[_ngcontent-%COMP%] {\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background:\n    radial-gradient(\n      circle,\n      rgba(255, 255, 255, 0.16),\n      rgba(255, 255, 255, 0.22));\n  border: 3px solid rgba(255, 255, 255, 0.28);\n  display: grid;\n  place-items: center;\n  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);\n}\n.mascot-orb[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 196px;\n  height: 196px;\n}\n.floating-chip[_ngcontent-%COMP%] {\n  position: absolute;\n  padding: 7px 14px;\n  border-radius: 999px;\n  font-size: 0.76rem;\n  font-weight: 700;\n  color: #1A1230;\n  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);\n}\n.chip-1[_ngcontent-%COMP%] {\n  top: 14px;\n  left: 10%;\n  background: #FFBE0B;\n}\n.chip-2[_ngcontent-%COMP%] {\n  bottom: 18px;\n  left: 4%;\n  background: #fff;\n  color: #471CA8;\n}\n.chip-3[_ngcontent-%COMP%] {\n  top: 44%;\n  right: 0;\n  background: #FF006E;\n  color: #fff;\n}\n.section-block[_ngcontent-%COMP%] {\n  margin-top: 56px;\n}\n.section-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.section-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 2.35rem;\n  color: var(--camora-primary);\n}\n.eyebrow[_ngcontent-%COMP%] {\n  display: inline-block;\n  font-size: 0.78rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: var(--camora-accent-intense);\n  margin-bottom: 4px;\n}\n.tematicas-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 14px;\n}\n.tematica-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px;\n  text-align: left;\n  cursor: pointer;\n  transition: transform 0.16s ease, border-color 0.16s ease;\n}\n.tematica-pill[_ngcontent-%COMP%]:hover {\n  transform: translateY(-3px);\n  border-color: var(--camora-primary);\n}\n.tematica-color[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 44px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.tematica-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.tematica-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--text-main);\n  font-size: 1rem;\n}\n.tematica-text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 0.8rem;\n}\n.cards-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));\n  gap: 22px;\n}\n/*# sourceMappingURL=home.page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HomePage, [{
    type: Component,
    args: [{ selector: "app-home-page", standalone: true, imports: [CommonModule, FormsModule, RouterLink, EventoCardComponent, OngCardComponent], template: `<section class="hero">\r
  <div class="container hero-grid">\r
    <div class="hero-copy">\r
      <h1 class="font-display">\r
        DIFERENTES CORES, FORMAS E EXPERI\xCANCIAS EM CONSTANTE DESCOBERTA\r
      </h1>\r
      <p>\r
        Conecte-se a eventos culturais, shows, oficinas, feiras e a\xE7\xF5es sociais de ONGs.\r
        Organize projetos com identidade visual pr\xF3pria e alcance quem realmente se interessa.\r
      </p>\r
\r
      <form class="hero-search" (ngSubmit)="pesquisar()">\r
        <input\r
          type="text"\r
          [(ngModel)]="buscaRapida"\r
          name="buscaRapida"\r
          placeholder="Buscar shows, oficinas, a\xE7\xF5es sociais ou cidades..."\r
        />\r
        <button type="submit" class="btn btn-accent">Explorar agora</button>\r
      </form>\r
\r
      <div class="hero-cta">\r
        <a routerLink="/eventos" class="btn btn-ghost">Ver todos os eventos</a>\r
        <a routerLink="/cadastro" class="btn btn-magenta">Sou Produtor ou ONG</a>\r
      </div>\r
    </div>\r
\r
    <div class="hero-mascot">\r
      <div class="mascot-orb">\r
        <img src="assets/camorasemfundo.png" alt="Mascote Camale\xE3o Camora" />\r
      </div>\r
    </div>\r
  </div>\r
</section>\r
\r
<section class="container section-block">\r
  <div class="section-head">\r
    <div>\r
      <span class="eyebrow">Explore por afinidade</span>\r
      <h2 class="font-display">Tem\xE1ticas em Destaque</h2>\r
    </div>\r
    <a routerLink="/eventos" class="btn btn-outline btn-sm">Ver vitrine completa</a>\r
  </div>\r
\r
  <div class="tematicas-grid">\r
    @for (t of tematicas(); track t.id) {\r
      <button type="button" class="tematica-pill surface-card" (click)="irParaTematica(t.id)">\r
        <span class="tematica-color" [style.background]="t.corHex || '#8338EC'"></span>\r
        <div class="tematica-text">\r
          <strong>{{ t.nome }}</strong>\r
          <span>{{ t.descricao }}</span>\r
        </div>\r
      </button>\r
    }\r
  </div>\r
</section>\r
\r
<section class="container section-block">\r
  <div class="section-head">\r
    <div>\r
      <span class="eyebrow">Programa\xE7\xE3o ativa</span>\r
      <h2 class="font-display">Eventos e A\xE7\xF5es em Alta</h2>\r
    </div>\r
    <a routerLink="/eventos" class="btn btn-outline btn-sm">Filtrar eventos</a>\r
  </div>\r
\r
  @if (loading()) {\r
    <div class="loader-bar"><span class="spinner"></span> Carregando descobertas...</div>\r
  } @else if (eventosDestaque().length === 0) {\r
    <div class="empty-state">\r
      <h3>Nenhum evento publicado ainda</h3>\r
      <p>Seja o primeiro produtor ou ONG a publicar um projeto na plataforma.</p>\r
      <a routerLink="/cadastro" class="btn btn-primary">Cadastrar organiza\xE7\xE3o</a>\r
    </div>\r
  } @else {\r
    <div class="cards-grid">\r
      @for (evento of eventosDestaque(); track evento.id) {\r
        <app-evento-card [evento]="evento"></app-evento-card>\r
      }\r
    </div>\r
  }\r
</section>\r
\r
@if (ongsDestaque().length > 0) {\r
  <section class="container section-block">\r
    <div class="section-head">\r
      <div>\r
        <span class="eyebrow">Impacto positivo</span>\r
        <h2 class="font-display">ONGs & Causas Parceiras</h2>\r
      </div>\r
      <a routerLink="/ongs" class="btn btn-outline btn-sm">Conhecer todas as ONGs</a>\r
    </div>\r
\r
    <div class="cards-grid">\r
      @for (ong of ongsDestaque(); track ong.id) {\r
        <app-ong-card [ong]="ong" (selecionar)="irParaOng($event)"></app-ong-card>\r
      }\r
    </div>\r
  </section>\r
}\r
`, styles: ["/* src/app/pages/home/home.page.scss */\n.hero {\n  background:\n    radial-gradient(\n      circle at top right,\n      rgba(255, 147, 10, 0.28),\n      transparent 45%),\n    linear-gradient(\n      135deg,\n      #2F0F78 0%,\n      #471CA8 58%,\n      #884AB2 100%);\n  color: #fff;\n  padding: 64px 0 72px;\n  border-bottom: 5px solid var(--camora-accent);\n}\n.hero-grid {\n  display: grid;\n  grid-template-columns: 1.35fr 1fr;\n  gap: 40px;\n  align-items: center;\n}\n@media (max-width: 900px) {\n  .hero-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.hero-pill {\n  background: rgba(255, 190, 11, 0.18);\n  border: 1px solid #FFBE0B;\n  color: #FFBE0B;\n  margin-bottom: 16px;\n}\n.hero-copy h1 {\n  font-size: clamp(2.6rem, 5vw, 4.1rem);\n  margin-bottom: 16px;\n}\n.hero-copy p {\n  font-size: 1.05rem;\n  color: rgba(255, 255, 255, 0.86);\n  max-width: 580px;\n  margin-bottom: 24px;\n}\n.hero-search {\n  display: flex;\n  gap: 10px;\n  background: rgba(255, 255, 255, 0.14);\n  padding: 8px;\n  border-radius: 999px;\n  backdrop-filter: blur(8px);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  margin-bottom: 22px;\n}\n.hero-search input {\n  flex: 1;\n  border: none;\n  background: transparent;\n  color: #fff;\n  padding: 8px 16px;\n  font-size: 0.96rem;\n  outline: none;\n}\n.hero-search input::placeholder {\n  color: rgba(255, 255, 255, 0.72);\n}\n@media (max-width: 540px) {\n  .hero-search {\n    flex-direction: column;\n    border-radius: 20px;\n  }\n}\n.hero-cta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.hero-mascot {\n  position: relative;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 290px;\n}\n.mascot-orb {\n  width: 240px;\n  height: 240px;\n  border-radius: 50%;\n  background:\n    radial-gradient(\n      circle,\n      rgba(255, 255, 255, 0.16),\n      rgba(255, 255, 255, 0.22));\n  border: 3px solid rgba(255, 255, 255, 0.28);\n  display: grid;\n  place-items: center;\n  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);\n}\n.mascot-orb img {\n  width: 196px;\n  height: 196px;\n}\n.floating-chip {\n  position: absolute;\n  padding: 7px 14px;\n  border-radius: 999px;\n  font-size: 0.76rem;\n  font-weight: 700;\n  color: #1A1230;\n  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.22);\n}\n.chip-1 {\n  top: 14px;\n  left: 10%;\n  background: #FFBE0B;\n}\n.chip-2 {\n  bottom: 18px;\n  left: 4%;\n  background: #fff;\n  color: #471CA8;\n}\n.chip-3 {\n  top: 44%;\n  right: 0;\n  background: #FF006E;\n  color: #fff;\n}\n.section-block {\n  margin-top: 56px;\n}\n.section-head {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  gap: 16px;\n  margin-bottom: 24px;\n  flex-wrap: wrap;\n}\n.section-head h2 {\n  font-size: 2.35rem;\n  color: var(--camora-primary);\n}\n.eyebrow {\n  display: inline-block;\n  font-size: 0.78rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: var(--camora-accent-intense);\n  margin-bottom: 4px;\n}\n.tematicas-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 14px;\n}\n.tematica-pill {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 16px;\n  text-align: left;\n  cursor: pointer;\n  transition: transform 0.16s ease, border-color 0.16s ease;\n}\n.tematica-pill:hover {\n  transform: translateY(-3px);\n  border-color: var(--camora-primary);\n}\n.tematica-color {\n  width: 16px;\n  height: 44px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.tematica-text {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n.tematica-text strong {\n  color: var(--text-main);\n  font-size: 1rem;\n}\n.tematica-text span {\n  color: var(--text-muted);\n  font-size: 0.8rem;\n}\n.cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));\n  gap: 22px;\n}\n/*# sourceMappingURL=home.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HomePage, { className: "HomePage", filePath: "src/app/pages/home/home.page.ts", lineNumber: 20 });
})();
export {
  HomePage
};
//# sourceMappingURL=chunk-YF7QDHYT.js.map
