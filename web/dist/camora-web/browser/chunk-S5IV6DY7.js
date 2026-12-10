import {
  UsuarioService
} from "./chunk-G46B477I.js";
import {
  EventoCardComponent
} from "./chunk-4QN46LHP.js";
import {
  TematicaService
} from "./chunk-KFLX75LR.js";
import {
  AuthService,
  ToastService
} from "./chunk-S7UCJKTX.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-WXOF6UBS.js";
import {
  EventoService
} from "./chunk-CO56TYZG.js";
import {
  ActivatedRoute,
  CommonModule,
  Component,
  ThemeService,
  __spreadProps,
  __spreadValues,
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
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-OECZ42HB.js";

// src/app/pages/eventos/eventos.page.ts
var _forTrack0 = ($index, $item) => $item.id;
function EventosPage_For_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    \u0275\u0275property("ngValue", t_r1.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r1.nome);
  }
}
function EventosPage_Conditional_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275element(1, "span", 28);
    \u0275\u0275text(2, " Buscando eventos...");
    \u0275\u0275elementEnd();
  }
}
function EventosPage_Conditional_66_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 27)(1, "h3");
    \u0275\u0275text(2, "Nenhum resultado encontrado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Tente ajustar os filtros ou explorar outras tem\xE1ticas.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 29);
    \u0275\u0275listener("click", function EventosPage_Conditional_66_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.limparFiltros());
    });
    \u0275\u0275text(6, "Ver todos os eventos");
    \u0275\u0275elementEnd()();
  }
}
function EventosPage_Conditional_67_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-evento-card", 33);
    \u0275\u0275listener("toggleSalvar", function EventosPage_Conditional_67_For_4_Template_app_evento_card_toggleSalvar_0_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.alternarSalvar($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r5 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275property("evento", ev_r5)("showSaveButton", ctx_r2.auth.userRole() === "ROLE_USER");
  }
}
function EventosPage_Conditional_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 30);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 31);
    \u0275\u0275repeaterCreate(3, EventosPage_Conditional_67_For_4_Template, 1, 2, "app-evento-card", 32, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", ctx_r2.eventos().length, " evento(s) encontrado(s)");
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.eventos());
  }
}
var EventosPage = class _EventosPage {
  eventoService = inject(EventoService);
  tematicaService = inject(TematicaService);
  usuarioService = inject(UsuarioService);
  auth = inject(AuthService);
  toast = inject(ToastService);
  theme = inject(ThemeService);
  route = inject(ActivatedRoute);
  loading = signal(true);
  eventos = signal([]);
  tematicas = signal([]);
  q = "";
  tematicaId = null;
  cidade = "";
  uf = "";
  gratuito = "";
  tipoAmbito = "";
  dataInicio = "";
  dataFim = "";
  ngOnInit() {
    this.theme.resetToDefault();
    this.tematicaService.listarTodas().subscribe({
      next: (list) => this.tematicas.set(list),
      error: () => {
      }
    });
    this.route.queryParams.subscribe((params) => {
      if (params["q"])
        this.q = params["q"];
      if (params["tematicaId"])
        this.tematicaId = Number(params["tematicaId"]);
      this.buscar();
    });
  }
  buscar() {
    const filtros = {
      q: this.q,
      tematicaId: this.tematicaId,
      cidade: this.cidade,
      uf: this.uf,
      gratuito: this.gratuito === "" ? null : this.gratuito === "true",
      tipoAmbito: this.tipoAmbito || null,
      dataInicio: this.dataInicio || void 0,
      dataFim: this.dataFim || void 0
    };
    this.loading.set(true);
    this.eventoService.listarPublicos(filtros).subscribe({
      next: (list) => {
        this.eventos.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error("Erro ao carregar eventos.");
      }
    });
  }
  limparFiltros() {
    this.q = "";
    this.tematicaId = null;
    this.cidade = "";
    this.uf = "";
    this.gratuito = "";
    this.tipoAmbito = "";
    this.dataInicio = "";
    this.dataFim = "";
    this.buscar();
  }
  alternarSalvar(evento) {
    if (this.auth.userRole() !== "ROLE_USER") {
      this.toast.error("Entre como Usu\xE1rio para salvar eventos.");
      return;
    }
    if (evento.salvoPeloUsuario) {
      this.usuarioService.removerEventoSalvo(evento.id).subscribe({
        next: () => {
          this.eventos.update((list) => list.map((e) => e.id === evento.id ? __spreadProps(__spreadValues({}, e), { salvoPeloUsuario: false }) : e));
          this.toast.show("Evento removido dos salvos.", "info");
        }
      });
    } else {
      this.usuarioService.salvarEvento(evento.id).subscribe({
        next: () => {
          this.eventos.update((list) => list.map((e) => e.id === evento.id ? __spreadProps(__spreadValues({}, e), { salvoPeloUsuario: true }) : e));
          this.toast.success("Evento salvo! Voc\xEA receber\xE1 avisos se houver altera\xE7\xF5es.");
        }
      });
    }
  }
  static \u0275fac = function EventosPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EventosPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EventosPage, selectors: [["app-eventos-page"]], decls: 68, vars: 10, consts: [[1, "page-banner"], [1, "container"], [1, "font-display"], [1, "container", "filters-wrapper"], [1, "filters-card", "surface-card", 3, "ngSubmit"], [1, "form-grid-3"], [1, "form-group"], ["type", "text", "name", "q", "placeholder", "Nome, tema ou descri\xE7\xE3o...", 3, "ngModelChange", "ngModel"], ["name", "tematicaId", 3, "ngModelChange", "ngModel"], [3, "ngValue"], ["name", "tipoAmbito", 3, "ngModelChange", "ngModel"], ["value", ""], ["value", "EVENTO"], ["value", "ACAO_SOCIAL"], ["type", "text", "name", "cidade", "placeholder", "Ex.: S\xE3o Paulo", 3, "ngModelChange", "ngModel"], ["type", "text", "maxlength", "2", "name", "uf", "placeholder", "SP", 3, "ngModelChange", "ngModel"], ["name", "gratuito", 3, "ngModelChange", "ngModel"], ["value", "true"], ["value", "false"], [1, "filters-footer"], [1, "dates-inline"], ["type", "date", "name", "dataInicio", 3, "ngModelChange", "ngModel"], ["type", "date", "name", "dataFim", 3, "ngModelChange", "ngModel"], [1, "filter-buttons"], ["type", "button", 1, "btn", "btn-outline", "btn-sm", 3, "click"], ["type", "submit", 1, "btn", "btn-primary", "btn-sm"], [1, "loader-bar"], [1, "empty-state"], [1, "spinner"], ["type", "button", 1, "btn", "btn-primary", 3, "click"], [1, "result-count"], [1, "cards-grid"], [3, "evento", "showSaveButton"], [3, "toggleSalvar", "evento", "showSaveButton"]], template: function EventosPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "h1", 2);
      \u0275\u0275text(3, "Vitrine de Eventos e A\xE7\xF5es Sociais");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p");
      \u0275\u0275text(5, "Filtre por tem\xE1tica, cidade, data, modalidade ou entrada gratuita e encontre sua pr\xF3xima experi\xEAncia.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(6, "section", 3)(7, "form", 4);
      \u0275\u0275listener("ngSubmit", function EventosPage_Template_form_ngSubmit_7_listener() {
        return ctx.buscar();
      });
      \u0275\u0275elementStart(8, "div", 5)(9, "div", 6)(10, "label");
      \u0275\u0275text(11, "Palavra-chave");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "input", 7);
      \u0275\u0275twoWayListener("ngModelChange", function EventosPage_Template_input_ngModelChange_12_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.q, $event) || (ctx.q = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(13, "div", 6)(14, "label");
      \u0275\u0275text(15, "Tem\xE1tica");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "select", 8);
      \u0275\u0275twoWayListener("ngModelChange", function EventosPage_Template_select_ngModelChange_16_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.tematicaId, $event) || (ctx.tematicaId = $event);
        return $event;
      });
      \u0275\u0275elementStart(17, "option", 9);
      \u0275\u0275text(18, "Todas as tem\xE1ticas");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(19, EventosPage_For_20_Template, 2, 2, "option", 9, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "div", 6)(22, "label");
      \u0275\u0275text(23, "\xC2mbito");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(24, "select", 10);
      \u0275\u0275twoWayListener("ngModelChange", function EventosPage_Template_select_ngModelChange_24_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.tipoAmbito, $event) || (ctx.tipoAmbito = $event);
        return $event;
      });
      \u0275\u0275elementStart(25, "option", 11);
      \u0275\u0275text(26, "Todos (Eventos e A\xE7\xF5es)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "option", 12);
      \u0275\u0275text(28, "Eventos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(29, "option", 13);
      \u0275\u0275text(30, "A\xE7\xF5es Sociais");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(31, "div", 5)(32, "div", 6)(33, "label");
      \u0275\u0275text(34, "Cidade");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(35, "input", 14);
      \u0275\u0275twoWayListener("ngModelChange", function EventosPage_Template_input_ngModelChange_35_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.cidade, $event) || (ctx.cidade = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(36, "div", 6)(37, "label");
      \u0275\u0275text(38, "UF");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "input", 15);
      \u0275\u0275twoWayListener("ngModelChange", function EventosPage_Template_input_ngModelChange_39_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.uf, $event) || (ctx.uf = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(40, "div", 6)(41, "label");
      \u0275\u0275text(42, "Entrada");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "select", 16);
      \u0275\u0275twoWayListener("ngModelChange", function EventosPage_Template_select_ngModelChange_43_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.gratuito, $event) || (ctx.gratuito = $event);
        return $event;
      });
      \u0275\u0275elementStart(44, "option", 11);
      \u0275\u0275text(45, "Gratuitos e Pagos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "option", 17);
      \u0275\u0275text(47, "Somente Gratuitos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(48, "option", 18);
      \u0275\u0275text(49, "Somente Pagos");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(50, "div", 19)(51, "div", 20)(52, "div", 6)(53, "label");
      \u0275\u0275text(54, "De");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(55, "input", 21);
      \u0275\u0275twoWayListener("ngModelChange", function EventosPage_Template_input_ngModelChange_55_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.dataInicio, $event) || (ctx.dataInicio = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "div", 6)(57, "label");
      \u0275\u0275text(58, "At\xE9");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(59, "input", 22);
      \u0275\u0275twoWayListener("ngModelChange", function EventosPage_Template_input_ngModelChange_59_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.dataFim, $event) || (ctx.dataFim = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(60, "div", 23)(61, "button", 24);
      \u0275\u0275listener("click", function EventosPage_Template_button_click_61_listener() {
        return ctx.limparFiltros();
      });
      \u0275\u0275text(62, "Limpar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "button", 25);
      \u0275\u0275text(64, "Aplicar Filtros");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(65, EventosPage_Conditional_65_Template, 3, 0, "div", 26)(66, EventosPage_Conditional_66_Template, 7, 0, "div", 27)(67, EventosPage_Conditional_67_Template, 5, 1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275twoWayProperty("ngModel", ctx.q);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.tematicaId);
      \u0275\u0275advance();
      \u0275\u0275property("ngValue", null);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.tematicas());
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.tipoAmbito);
      \u0275\u0275advance(11);
      \u0275\u0275twoWayProperty("ngModel", ctx.cidade);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.uf);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.gratuito);
      \u0275\u0275advance(12);
      \u0275\u0275twoWayProperty("ngModel", ctx.dataInicio);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.dataFim);
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.loading() ? 65 : ctx.eventos().length === 0 ? 66 : 67);
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, NgModel, NgForm, EventoCardComponent], styles: ["\n\n.page-banner[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  padding: 42px 0;\n  border-bottom: 4px solid var(--camora-accent);\n}\n.page-banner[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.8rem;\n  margin: 8px 0 6px;\n}\n.page-banner[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  opacity: 0.88;\n}\n.banner-tag[_ngcontent-%COMP%] {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.filters-wrapper[_ngcontent-%COMP%] {\n  margin-top: -24px;\n}\n.filters-card[_ngcontent-%COMP%] {\n  padding: 22px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  margin-bottom: 28px;\n}\n.filters-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.dates-inline[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.filter-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n}\n.result-count[_ngcontent-%COMP%] {\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: var(--camora-primary);\n  margin-bottom: 14px;\n}\n.cards-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));\n  gap: 22px;\n}\n/*# sourceMappingURL=eventos.page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventosPage, [{
    type: Component,
    args: [{ selector: "app-eventos-page", standalone: true, imports: [CommonModule, FormsModule, EventoCardComponent], template: `<section class="page-banner">\r
  <div class="container">\r
    <h1 class="font-display">Vitrine de Eventos e A\xE7\xF5es Sociais</h1>\r
    <p>Filtre por tem\xE1tica, cidade, data, modalidade ou entrada gratuita e encontre sua pr\xF3xima experi\xEAncia.</p>\r
  </div>\r
</section>\r
\r
<section class="container filters-wrapper">\r
  <form class="filters-card surface-card" (ngSubmit)="buscar()">\r
    <div class="form-grid-3">\r
      <div class="form-group">\r
        <label>Palavra-chave</label>\r
        <input type="text" [(ngModel)]="q" name="q" placeholder="Nome, tema ou descri\xE7\xE3o..." />\r
      </div>\r
\r
      <div class="form-group">\r
        <label>Tem\xE1tica</label>\r
        <select [(ngModel)]="tematicaId" name="tematicaId">\r
          <option [ngValue]="null">Todas as tem\xE1ticas</option>\r
          @for (t of tematicas(); track t.id) {\r
            <option [ngValue]="t.id">{{ t.nome }}</option>\r
          }\r
        </select>\r
      </div>\r
\r
      <div class="form-group">\r
        <label>\xC2mbito</label>\r
        <select [(ngModel)]="tipoAmbito" name="tipoAmbito">\r
          <option value="">Todos (Eventos e A\xE7\xF5es)</option>\r
          <option value="EVENTO">Eventos</option>\r
          <option value="ACAO_SOCIAL">A\xE7\xF5es Sociais</option>\r
        </select>\r
      </div>\r
    </div>\r
\r
    <div class="form-grid-3">\r
      <div class="form-group">\r
        <label>Cidade</label>\r
        <input type="text" [(ngModel)]="cidade" name="cidade" placeholder="Ex.: S\xE3o Paulo" />\r
      </div>\r
\r
      <div class="form-group">\r
        <label>UF</label>\r
        <input type="text" maxlength="2" [(ngModel)]="uf" name="uf" placeholder="SP" />\r
      </div>\r
\r
      <div class="form-group">\r
        <label>Entrada</label>\r
        <select [(ngModel)]="gratuito" name="gratuito">\r
          <option value="">Gratuitos e Pagos</option>\r
          <option value="true">Somente Gratuitos</option>\r
          <option value="false">Somente Pagos</option>\r
        </select>\r
      </div>\r
    </div>\r
\r
    <div class="filters-footer">\r
      <div class="dates-inline">\r
        <div class="form-group">\r
          <label>De</label>\r
          <input type="date" [(ngModel)]="dataInicio" name="dataInicio" />\r
        </div>\r
        <div class="form-group">\r
          <label>At\xE9</label>\r
          <input type="date" [(ngModel)]="dataFim" name="dataFim" />\r
        </div>\r
      </div>\r
\r
      <div class="filter-buttons">\r
        <button type="button" class="btn btn-outline btn-sm" (click)="limparFiltros()">Limpar</button>\r
        <button type="submit" class="btn btn-primary btn-sm">Aplicar Filtros</button>\r
      </div>\r
    </div>\r
  </form>\r
\r
  @if (loading()) {\r
    <div class="loader-bar"><span class="spinner"></span> Buscando eventos...</div>\r
  } @else if (eventos().length === 0) {\r
    <div class="empty-state">\r
      <h3>Nenhum resultado encontrado</h3>\r
      <p>Tente ajustar os filtros ou explorar outras tem\xE1ticas.</p>\r
      <button type="button" class="btn btn-primary" (click)="limparFiltros()">Ver todos os eventos</button>\r
    </div>\r
  } @else {\r
    <p class="result-count">{{ eventos().length }} evento(s) encontrado(s)</p>\r
    <div class="cards-grid">\r
      @for (ev of eventos(); track ev.id) {\r
        <app-evento-card\r
          [evento]="ev"\r
          [showSaveButton]="auth.userRole() === 'ROLE_USER'"\r
          (toggleSalvar)="alternarSalvar($event)"\r
        ></app-evento-card>\r
      }\r
    </div>\r
  }\r
</section>\r
`, styles: ["/* src/app/pages/eventos/eventos.page.scss */\n.page-banner {\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  padding: 42px 0;\n  border-bottom: 4px solid var(--camora-accent);\n}\n.page-banner h1 {\n  font-size: 2.8rem;\n  margin: 8px 0 6px;\n}\n.page-banner p {\n  margin: 0;\n  opacity: 0.88;\n}\n.banner-tag {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.filters-wrapper {\n  margin-top: -24px;\n}\n.filters-card {\n  padding: 22px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  margin-bottom: 28px;\n}\n.filters-footer {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.dates-inline {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.filter-buttons {\n  display: flex;\n  gap: 10px;\n}\n.result-count {\n  font-size: 0.88rem;\n  font-weight: 700;\n  color: var(--camora-primary);\n  margin-bottom: 14px;\n}\n.cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));\n  gap: 22px;\n}\n/*# sourceMappingURL=eventos.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EventosPage, { className: "EventosPage", filePath: "src/app/pages/eventos/eventos.page.ts", lineNumber: 21 });
})();
export {
  EventosPage
};
//# sourceMappingURL=chunk-S5IV6DY7.js.map
