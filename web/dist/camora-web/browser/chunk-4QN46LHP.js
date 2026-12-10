import {
  CommonModule,
  Component,
  DatePipe,
  EventEmitter,
  Input,
  Output,
  RouterLink,
  SlicePipe,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-OECZ42HB.js";

// src/app/components/evento-card/evento-card.component.ts
var _c0 = (a0) => ["/eventos", a0];
function EventoCardComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 2);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.evento.imagemCapaUrl, \u0275\u0275sanitizeUrl)("alt", ctx_r0.evento.nome);
  }
}
function EventoCardComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background", ctx_r0.accentColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.evento.tematica.nome, " ");
  }
}
function EventoCardComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 6);
    \u0275\u0275text(1, "Para voc\xEA");
    \u0275\u0275elementEnd();
  }
}
function EventoCardComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275textInterpolate2(" ", ctx_r0.evento.local == null ? null : ctx_r0.evento.local.cidade, "", (ctx_r0.evento.local == null ? null : ctx_r0.evento.local.uf) ? " / " + (ctx_r0.evento.local == null ? null : ctx_r0.evento.local.uf) : "", " ");
  }
}
function EventoCardComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Local a definir ");
  }
}
function EventoCardComponent_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 16);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.creatorLogo, \u0275\u0275sanitizeUrl)("alt", ctx_r0.evento.organizadorNome || "Logo do criador");
  }
}
function EventoCardComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function EventoCardComponent_Conditional_31_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleSalvar.emit(ctx_r0.evento));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("btn-magenta", ctx_r0.evento.salvoPeloUsuario)("btn-outline", !ctx_r0.evento.salvoPeloUsuario);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.evento.salvoPeloUsuario ? "Salvo" : "Salvar", " ");
  }
}
var EventoCardComponent = class _EventoCardComponent {
  evento;
  showSaveButton = false;
  toggleSalvar = new EventEmitter();
  get creatorLogo() {
    return this.evento.logoCriador || this.evento.identidadeVisual?.logo || null;
  }
  get accentColor() {
    return this.evento.tematica?.corHex || this.evento.identidadeVisual?.corDestaque || "#FF930A";
  }
  get coverBackground() {
    const c1 = this.evento.identidadeVisual?.corPrincipal || "#471CA8";
    const c2 = this.evento.identidadeVisual?.corSecundaria || "#884AB2";
    return `linear-gradient(135deg, ${c1} 0%, ${c2} 65%, ${this.accentColor} 100%)`;
  }
  get precoResumo() {
    if (this.evento.gratuito)
      return "Gratuito";
    if (!this.evento.tiposIngresso?.length)
      return "Consultar";
    const min = Math.min(...this.evento.tiposIngresso.map((t) => Number(t.valor || 0)));
    return min === 0 ? "Gratuito" : `A partir de R$ ${min.toFixed(2).replace(".", ",")}`;
  }
  static \u0275fac = function EventoCardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _EventoCardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _EventoCardComponent, selectors: [["app-evento-card"]], inputs: { evento: "evento", showSaveButton: "showSaveButton" }, outputs: { toggleSalvar: "toggleSalvar" }, decls: 32, vars: 31, consts: [[1, "evento-card", "surface-card"], [1, "card-cover"], [1, "cover-img", 3, "src", "alt"], [1, "cover-badges"], [1, "badge", 2, "color", "#fff", 3, "background"], [1, "badge", "ambito-badge"], [1, "badge", "recommended-badge"], [1, "card-body"], [1, "card-meta"], [1, "date-pill"], [1, "price-pill"], [1, "card-title"], [3, "routerLink"], [1, "card-desc"], [1, "card-info-row"], [1, "org-chip"], [1, "org-logo", 3, "src", "alt"], [1, "card-actions"], [1, "btn", "btn-primary", "btn-sm", 3, "routerLink"], ["type", "button", 1, "btn", "btn-sm", 3, "btn-magenta", "btn-outline"], [1, "badge", 2, "color", "#fff"], ["type", "button", 1, "btn", "btn-sm", 3, "click"]], template: function EventoCardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "article", 0)(1, "div", 1);
      \u0275\u0275template(2, EventoCardComponent_Conditional_2_Template, 1, 2, "img", 2);
      \u0275\u0275elementStart(3, "div", 3);
      \u0275\u0275template(4, EventoCardComponent_Conditional_4_Template, 2, 3, "span", 4);
      \u0275\u0275elementStart(5, "span", 5);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(7, EventoCardComponent_Conditional_7_Template, 2, 0, "span", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 7)(9, "div", 8)(10, "span", 9);
      \u0275\u0275text(11);
      \u0275\u0275pipe(12, "date");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "span", 10);
      \u0275\u0275text(14);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "h3", 11)(16, "a", 12);
      \u0275\u0275text(17);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(18, "p", 13);
      \u0275\u0275text(19);
      \u0275\u0275pipe(20, "slice");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 14)(22, "span");
      \u0275\u0275template(23, EventoCardComponent_Conditional_23_Template, 1, 2)(24, EventoCardComponent_Conditional_24_Template, 1, 0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "span", 15);
      \u0275\u0275template(26, EventoCardComponent_Conditional_26_Template, 1, 2, "img", 16);
      \u0275\u0275text(27);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "div", 17)(29, "a", 18);
      \u0275\u0275text(30, "Ver detalhes");
      \u0275\u0275elementEnd();
      \u0275\u0275template(31, EventoCardComponent_Conditional_31_Template, 2, 5, "button", 19);
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275styleProp("background", ctx.coverBackground);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.evento.imagemCapaUrl ? 2 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.evento.tematica ? 4 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.evento.tipoAmbito === "ACAO_SOCIAL" ? "A\xE7\xE3o Social" : "Evento", " ");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.evento.priorizado ? 7 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(12, 20, ctx.evento.dataInicio, "dd MMM yyyy \u2022 HH:mm"));
      \u0275\u0275advance(2);
      \u0275\u0275classProp("free", ctx.evento.gratuito);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.precoResumo);
      \u0275\u0275advance(2);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(27, _c0, ctx.evento.id));
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.evento.nome);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate2(" ", \u0275\u0275pipeBind3(20, 23, ctx.evento.descricao || "Confira todos os detalhes, programa\xE7\xE3o e informa\xE7\xF5es de acesso.", 0, 120), "", ((ctx.evento.descricao == null ? null : ctx.evento.descricao.length) || 0) > 120 ? "..." : "", " ");
      \u0275\u0275advance(4);
      \u0275\u0275conditional((ctx.evento.local == null ? null : ctx.evento.local.cidade) ? 23 : 24);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.creatorLogo ? 26 : -1);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate2(" ", ctx.evento.organizadorTipo === "ONG" ? "ONG" : "Produtor", ": ", ctx.evento.organizadorNome || "Camora", " ");
      \u0275\u0275advance(2);
      \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(29, _c0, ctx.evento.id));
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.showSaveButton ? 31 : -1);
    }
  }, dependencies: [CommonModule, SlicePipe, DatePipe, RouterLink], styles: ["\n\n.evento-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.evento-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n}\n.card-cover[_ngcontent-%COMP%] {\n  position: relative;\n  height: 168px;\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  overflow: hidden;\n}\n.cover-img[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  opacity: 0.38;\n}\n.cover-badges[_ngcontent-%COMP%], \n.recommended-badge[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n}\n.cover-badges[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.ambito-badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  backdrop-filter: blur(6px);\n  color: #fff;\n}\n.recommended-badge[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  background: #FFBE0B;\n  color: #1A1230;\n}\n.card-body[_ngcontent-%COMP%] {\n  padding: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  flex: 1;\n}\n.card-meta[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.78rem;\n  font-weight: 700;\n}\n.date-pill[_ngcontent-%COMP%] {\n  color: var(--camora-secondary);\n}\n.price-pill[_ngcontent-%COMP%] {\n  color: var(--camora-accent-intense);\n}\n.price-pill.free[_ngcontent-%COMP%] {\n  color: #15803D;\n}\n.card-title[_ngcontent-%COMP%] {\n  font-size: 1.55rem;\n  color: var(--text-main);\n}\n.card-title[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: var(--camora-primary);\n}\n.card-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.88rem;\n  color: var(--text-muted);\n  flex: 1;\n}\n.card-info-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  font-size: 0.8rem;\n  color: var(--text-muted);\n  padding-top: 8px;\n  border-top: 1px solid var(--border-color);\n}\n.org-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-weight: 600;\n  color: var(--camora-primary);\n}\n.org-logo[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  border-radius: 6px;\n  object-fit: contain;\n  background: #fff;\n  border: 1px solid var(--border-color);\n  padding: 2px;\n  flex-shrink: 0;\n}\n.card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  margin-top: 6px;\n}\n/*# sourceMappingURL=evento-card.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(EventoCardComponent, [{
    type: Component,
    args: [{ selector: "app-evento-card", standalone: true, imports: [CommonModule, RouterLink], template: `<article class="evento-card surface-card">\r
  <div class="card-cover" [style.background]="coverBackground">\r
    @if (evento.imagemCapaUrl) {\r
      <img [src]="evento.imagemCapaUrl" [alt]="evento.nome" class="cover-img" />\r
    }\r
    <div class="cover-badges">\r
      @if (evento.tematica) {\r
        <span class="badge" [style.background]="accentColor" style="color:#fff">\r
          {{ evento.tematica.nome }}\r
        </span>\r
      }\r
      <span class="badge ambito-badge">\r
        {{ evento.tipoAmbito === 'ACAO_SOCIAL' ? 'A\xE7\xE3o Social' : 'Evento' }}\r
      </span>\r
    </div>\r
\r
    @if (evento.priorizado) {\r
      <span class="badge recommended-badge">Para voc\xEA</span>\r
    }\r
  </div>\r
\r
  <div class="card-body">\r
    <div class="card-meta">\r
      <span class="date-pill">{{ evento.dataInicio | date: 'dd MMM yyyy \u2022 HH:mm' }}</span>\r
      <span class="price-pill" [class.free]="evento.gratuito">{{ precoResumo }}</span>\r
    </div>\r
\r
    <h3 class="card-title">\r
      <a [routerLink]="['/eventos', evento.id]">{{ evento.nome }}</a>\r
    </h3>\r
\r
    <p class="card-desc">\r
      {{ (evento.descricao || 'Confira todos os detalhes, programa\xE7\xE3o e informa\xE7\xF5es de acesso.') | slice:0:120 }}{{ (evento.descricao?.length || 0) > 120 ? '...' : '' }}\r
    </p>\r
\r
    <div class="card-info-row">\r
      <span>\r
        @if (evento.local?.cidade) {\r
          {{ evento.local?.cidade }}{{ evento.local?.uf ? ' / ' + evento.local?.uf : '' }}\r
        } @else {\r
          Local a definir\r
        }\r
      </span>\r
      <span class="org-chip">\r
        @if (creatorLogo) {\r
          <img [src]="creatorLogo" [alt]="evento.organizadorNome || 'Logo do criador'" class="org-logo" />\r
        }\r
        {{ evento.organizadorTipo === 'ONG' ? 'ONG' : 'Produtor' }}: {{ evento.organizadorNome || 'Camora' }}\r
      </span>\r
    </div>\r
\r
    <div class="card-actions">\r
      <a [routerLink]="['/eventos', evento.id]" class="btn btn-primary btn-sm">Ver detalhes</a>\r
      @if (showSaveButton) {\r
        <button\r
          type="button"\r
          class="btn btn-sm"\r
          [class.btn-magenta]="evento.salvoPeloUsuario"\r
          [class.btn-outline]="!evento.salvoPeloUsuario"\r
          (click)="toggleSalvar.emit(evento)">\r
          {{ evento.salvoPeloUsuario ? 'Salvo' : 'Salvar' }}\r
        </button>\r
      }\r
    </div>\r
  </div>\r
</article>\r
`, styles: ["/* src/app/components/evento-card/evento-card.component.scss */\n.evento-card {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.evento-card:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n}\n.card-cover {\n  position: relative;\n  height: 168px;\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  overflow: hidden;\n}\n.cover-img {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  opacity: 0.38;\n}\n.cover-badges,\n.recommended-badge {\n  position: relative;\n  z-index: 2;\n}\n.cover-badges {\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.ambito-badge {\n  background: rgba(255, 255, 255, 0.2);\n  backdrop-filter: blur(6px);\n  color: #fff;\n}\n.recommended-badge {\n  align-self: flex-start;\n  background: #FFBE0B;\n  color: #1A1230;\n}\n.card-body {\n  padding: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  flex: 1;\n}\n.card-meta {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.78rem;\n  font-weight: 700;\n}\n.date-pill {\n  color: var(--camora-secondary);\n}\n.price-pill {\n  color: var(--camora-accent-intense);\n}\n.price-pill.free {\n  color: #15803D;\n}\n.card-title {\n  font-size: 1.55rem;\n  color: var(--text-main);\n}\n.card-title a:hover {\n  color: var(--camora-primary);\n}\n.card-desc {\n  margin: 0;\n  font-size: 0.88rem;\n  color: var(--text-muted);\n  flex: 1;\n}\n.card-info-row {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  font-size: 0.8rem;\n  color: var(--text-muted);\n  padding-top: 8px;\n  border-top: 1px solid var(--border-color);\n}\n.org-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-weight: 600;\n  color: var(--camora-primary);\n}\n.org-logo {\n  width: 22px;\n  height: 22px;\n  border-radius: 6px;\n  object-fit: contain;\n  background: #fff;\n  border: 1px solid var(--border-color);\n  padding: 2px;\n  flex-shrink: 0;\n}\n.card-actions {\n  display: flex;\n  gap: 10px;\n  margin-top: 6px;\n}\n/*# sourceMappingURL=evento-card.component.css.map */\n"] }]
  }], null, { evento: [{
    type: Input,
    args: [{ required: true }]
  }], showSaveButton: [{
    type: Input
  }], toggleSalvar: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(EventoCardComponent, { className: "EventoCardComponent", filePath: "src/app/components/evento-card/evento-card.component.ts", lineNumber: 13 });
})();

export {
  EventoCardComponent
};
//# sourceMappingURL=chunk-4QN46LHP.js.map
