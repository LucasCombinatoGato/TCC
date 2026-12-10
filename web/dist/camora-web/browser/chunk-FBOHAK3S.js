import {
  CommonModule,
  Component,
  EventEmitter,
  Input,
  Output,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-OECZ42HB.js";

// src/app/components/ong-card/ong-card.component.ts
function OngCardComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 2);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r0.ong.identidadeVisual == null ? null : ctx_r0.ong.identidadeVisual.logo, \u0275\u0275sanitizeUrl)("alt", ctx_r0.ong.nome);
  }
}
function OngCardComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("background", ctx_r0.accentColor);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.initials);
  }
}
function OngCardComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", ctx_r0.ong.local == null ? null : ctx_r0.ong.local.cidade, "", (ctx_r0.ong.local == null ? null : ctx_r0.ong.local.uf) ? " / " + (ctx_r0.ong.local == null ? null : ctx_r0.ong.local.uf) : "", "");
  }
}
function OngCardComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.ong.dadosContato == null ? null : ctx_r0.ong.dadosContato.redesSociais);
  }
}
var OngCardComponent = class _OngCardComponent {
  ong;
  selecionar = new EventEmitter();
  get primaryColor() {
    return this.ong.identidadeVisual?.usarIdentidadePadrao === false ? this.ong.identidadeVisual?.corPrincipal || "#471CA8" : "#471CA8";
  }
  get secondaryColor() {
    return this.ong.identidadeVisual?.usarIdentidadePadrao === false ? this.ong.identidadeVisual?.corSecundaria || "#884AB2" : "#884AB2";
  }
  get accentColor() {
    return this.ong.identidadeVisual?.usarIdentidadePadrao === false ? this.ong.identidadeVisual?.corDestaque || "#FF930A" : "#FF930A";
  }
  get initials() {
    return (this.ong.nome || "ON").split(" ").slice(0, 2).map((p) => p[0]).join("").toUpperCase();
  }
  static \u0275fac = function OngCardComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OngCardComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OngCardComponent, selectors: [["app-ong-card"]], inputs: { ong: "ong" }, outputs: { selecionar: "selecionar" }, decls: 16, vars: 9, consts: [[1, "ong-card", "surface-card"], [1, "ong-banner"], [1, "ong-logo", 3, "src", "alt"], [1, "ong-monogram", 3, "background"], [1, "badge", "ong-badge"], [1, "ong-body"], [1, "font-display"], [1, "ong-desc"], [1, "ong-meta"], ["type", "button", 1, "btn", "btn-primary", "btn-sm", 3, "click"], [1, "ong-monogram"]], template: function OngCardComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "article", 0)(1, "div", 1);
      \u0275\u0275template(2, OngCardComponent_Conditional_2_Template, 1, 2, "img", 2)(3, OngCardComponent_Conditional_3_Template, 2, 3, "div", 3);
      \u0275\u0275elementStart(4, "span", 4);
      \u0275\u0275text(5, "ONG Parceira");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(6, "div", 5)(7, "h3", 6);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "p", 7);
      \u0275\u0275text(10);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 8);
      \u0275\u0275template(12, OngCardComponent_Conditional_12_Template, 2, 2, "span")(13, OngCardComponent_Conditional_13_Template, 2, 1, "span");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "button", 9);
      \u0275\u0275listener("click", function OngCardComponent_Template_button_click_14_listener() {
        return ctx.selecionar.emit(ctx.ong);
      });
      \u0275\u0275text(15, " Ver a\xE7\xF5es e detalhes ");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275styleProp("background", "linear-gradient(135deg," + ctx.primaryColor + "," + ctx.secondaryColor + ")");
      \u0275\u0275advance();
      \u0275\u0275conditional((ctx.ong.identidadeVisual == null ? null : ctx.ong.identidadeVisual.logo) ? 2 : 3);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.ong.nome);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.ong.descricao || "Organiza\xE7\xE3o social engajada em a\xE7\xF5es comunit\xE1rias e divulga\xE7\xE3o de impacto positivo.", " ");
      \u0275\u0275advance(2);
      \u0275\u0275conditional((ctx.ong.local == null ? null : ctx.ong.local.cidade) ? 12 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional((ctx.ong.dadosContato == null ? null : ctx.ong.dadosContato.redesSociais) ? 13 : -1);
      \u0275\u0275advance();
      \u0275\u0275styleProp("background", ctx.primaryColor);
    }
  }, dependencies: [CommonModule], styles: ["\n\n.ong-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.ong-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n}\n.ong-banner[_ngcontent-%COMP%] {\n  padding: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  color: #fff;\n}\n.ong-logo[_ngcontent-%COMP%], \n.ong-monogram[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 16px;\n  object-fit: cover;\n  display: grid;\n  place-items: center;\n  font-family: var(--font-display);\n  font-size: 1.5rem;\n  color: #fff;\n  border: 2px solid rgba(255, 255, 255, 0.5);\n  background: #fff;\n}\n.ong-badge[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  color: #fff;\n}\n.ong-body[_ngcontent-%COMP%] {\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  flex: 1;\n}\n.ong-body[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.65rem;\n  color: var(--text-main);\n}\n.ong-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.89rem;\n  color: var(--text-muted);\n  flex: 1;\n}\n.ong-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  font-size: 0.8rem;\n  color: var(--camora-primary);\n  font-weight: 600;\n}\n/*# sourceMappingURL=ong-card.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OngCardComponent, [{
    type: Component,
    args: [{ selector: "app-ong-card", standalone: true, imports: [CommonModule], template: `<article class="ong-card surface-card">\r
  <div class="ong-banner" [style.background]="'linear-gradient(135deg,' + primaryColor + ',' + secondaryColor + ')'">\r
    @if (ong.identidadeVisual?.logo) {\r
      <img [src]="ong.identidadeVisual?.logo" [alt]="ong.nome" class="ong-logo" />\r
    } @else {\r
      <div class="ong-monogram" [style.background]="accentColor">{{ initials }}</div>\r
    }\r
    <span class="badge ong-badge">ONG Parceira</span>\r
  </div>\r
\r
  <div class="ong-body">\r
    <h3 class="font-display">{{ ong.nome }}</h3>\r
    <p class="ong-desc">\r
      {{ ong.descricao || 'Organiza\xE7\xE3o social engajada em a\xE7\xF5es comunit\xE1rias e divulga\xE7\xE3o de impacto positivo.' }}\r
    </p>\r
\r
    <div class="ong-meta">\r
      @if (ong.local?.cidade) {\r
        <span>{{ ong.local?.cidade }}{{ ong.local?.uf ? ' / ' + ong.local?.uf : '' }}</span>\r
      }\r
      @if (ong.dadosContato?.redesSociais) {\r
        <span>{{ ong.dadosContato?.redesSociais }}</span>\r
      }\r
    </div>\r
\r
    <button type="button" class="btn btn-primary btn-sm" [style.background]="primaryColor" (click)="selecionar.emit(ong)">\r
      Ver a\xE7\xF5es e detalhes\r
    </button>\r
  </div>\r
</article>\r
`, styles: ["/* src/app/components/ong-card/ong-card.component.scss */\n.ong-card {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.ong-card:hover {\n  transform: translateY(-4px);\n  box-shadow: var(--shadow-md);\n}\n.ong-banner {\n  padding: 20px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  color: #fff;\n}\n.ong-logo,\n.ong-monogram {\n  width: 56px;\n  height: 56px;\n  border-radius: 16px;\n  object-fit: cover;\n  display: grid;\n  place-items: center;\n  font-family: var(--font-display);\n  font-size: 1.5rem;\n  color: #fff;\n  border: 2px solid rgba(255, 255, 255, 0.5);\n  background: #fff;\n}\n.ong-badge {\n  background: rgba(255, 255, 255, 0.2);\n  color: #fff;\n}\n.ong-body {\n  padding: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  flex: 1;\n}\n.ong-body h3 {\n  font-size: 1.65rem;\n  color: var(--text-main);\n}\n.ong-desc {\n  margin: 0;\n  font-size: 0.89rem;\n  color: var(--text-muted);\n  flex: 1;\n}\n.ong-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n  font-size: 0.8rem;\n  color: var(--camora-primary);\n  font-weight: 600;\n}\n/*# sourceMappingURL=ong-card.component.css.map */\n"] }]
  }], null, { ong: [{
    type: Input,
    args: [{ required: true }]
  }], selecionar: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OngCardComponent, { className: "OngCardComponent", filePath: "src/app/components/ong-card/ong-card.component.ts", lineNumber: 12 });
})();

export {
  OngCardComponent
};
//# sourceMappingURL=chunk-FBOHAK3S.js.map
