import {
  ProdutorService
} from "./chunk-OPKKZ7GE.js";
import {
  AuthService,
  ToastService
} from "./chunk-S7UCJKTX.js";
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
  CAMORA_DEFAULT_IDENTITY,
  CommonModule,
  Component,
  EventEmitter,
  Input,
  Output,
  RouterLink,
  ThemeService,
  __spreadProps,
  __spreadValues,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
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
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-OECZ42HB.js";

// src/app/components/seletor-identidade-visual/seletor-identidade-visual.component.ts
var _forTrack0 = ($index, $item) => $item.nome;
function SeletorIdentidadeVisualComponent_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 26);
    \u0275\u0275listener("click", function SeletorIdentidadeVisualComponent_For_17_Template_button_click_0_listener() {
      const p_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.aplicarPreset(p_r2));
    });
    \u0275\u0275element(1, "i")(2, "i")(3, "i");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", p_r2.principal);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", p_r2.secundaria);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", p_r2.destaque);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", p_r2.nome, " ");
  }
}
function SeletorIdentidadeVisualComponent_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "button", 27);
    \u0275\u0275listener("click", function SeletorIdentidadeVisualComponent_Conditional_45_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.onSubmit());
    });
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 28);
    \u0275\u0275listener("click", function SeletorIdentidadeVisualComponent_Conditional_45_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.restaurarPadrao.emit());
    });
    \u0275\u0275text(4, " Restaurar Padr\xE3o Camora ");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.saving);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r2.saving ? "Salvando..." : "Salvar Identidade Visual", " ");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r2.saving);
  }
}
var SeletorIdentidadeVisualComponent = class _SeletorIdentidadeVisualComponent {
  identidade = __spreadValues({}, CAMORA_DEFAULT_IDENTITY);
  organizacaoNome = "Sua Organiza\xE7\xE3o";
  showSaveButton = true;
  saving = false;
  identidadeChange = new EventEmitter();
  salvar = new EventEmitter();
  restaurarPadrao = new EventEmitter();
  model = __spreadValues({}, CAMORA_DEFAULT_IDENTITY);
  presets = [
    { nome: "Camora Oficial", principal: "#471CA8", secundaria: "#884AB2", destaque: "#FF930A" },
    { nome: "Festival Neon", principal: "#8338EC", secundaria: "#FF006E", destaque: "#FFBE0B" },
    { nome: "Impacto Social", principal: "#1E3A8A", secundaria: "#3A86FF", destaque: "#FB5607" },
    { nome: "Energia Solar", principal: "#5F0F40", secundaria: "#D1105A", destaque: "#FF930A" }
  ];
  ngOnChanges(changes) {
    if (changes["identidade"] && this.identidade) {
      this.model = __spreadValues(__spreadValues({}, CAMORA_DEFAULT_IDENTITY), this.identidade);
    }
  }
  onTogglePadrao(usarPadrao) {
    if (usarPadrao) {
      this.model = __spreadProps(__spreadValues({}, this.model), {
        usarIdentidadePadrao: true,
        corPrincipal: CAMORA_DEFAULT_IDENTITY.corPrincipal,
        corSecundaria: CAMORA_DEFAULT_IDENTITY.corSecundaria,
        corDestaque: CAMORA_DEFAULT_IDENTITY.corDestaque
      });
    } else {
      this.model = __spreadProps(__spreadValues({}, this.model), { usarIdentidadePadrao: false });
    }
    this.emitChange();
  }
  aplicarPreset(preset) {
    this.model = __spreadProps(__spreadValues({}, this.model), {
      usarIdentidadePadrao: false,
      corPrincipal: preset.principal,
      corSecundaria: preset.secundaria,
      corDestaque: preset.destaque
    });
    this.emitChange();
  }
  onLogoUpload(event) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file)
      return;
    const reader = new FileReader();
    reader.onload = () => {
      this.model.logo = String(reader.result || "");
      this.emitChange();
    };
    reader.readAsDataURL(file);
  }
  emitChange() {
    this.identidadeChange.emit(__spreadValues({}, this.model));
  }
  onSubmit() {
    this.salvar.emit(__spreadValues({}, this.model));
  }
  static \u0275fac = function SeletorIdentidadeVisualComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SeletorIdentidadeVisualComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SeletorIdentidadeVisualComponent, selectors: [["app-seletor-identidade-visual"]], inputs: { identidade: "identidade", organizacaoNome: "organizacaoNome", showSaveButton: "showSaveButton", saving: "saving" }, outputs: { identidadeChange: "identidadeChange", salvar: "salvar", restaurarPadrao: "restaurarPadrao" }, features: [\u0275\u0275NgOnChangesFeature], decls: 63, vars: 30, consts: [[1, "identity-builder"], [1, "builder-controls"], [1, "mode-switch"], ["type", "button", 1, "mode-card", 3, "click"], [1, "presets-row"], ["type", "button", 1, "preset-chip"], [1, "form-group"], ["for", "logoUrl"], [1, "logo-input-row"], ["id", "logoUrl", "type", "text", "placeholder", "https://exemplo.com/logo.png", 3, "ngModelChange", "ngModel"], [1, "btn", "btn-outline", "btn-sm", "upload-label"], ["type", "file", "accept", "image/*", "hidden", "", 3, "change"], [1, "form-grid-3"], [1, "color-picker-row"], ["type", "color", 3, "ngModelChange", "ngModel", "disabled"], ["type", "text", 3, "ngModelChange", "ngModel", "disabled"], [1, "builder-actions"], [1, "live-preview", "surface-card"], [1, "preview-header"], [1, "preview-brand"], ["alt", "Preview Logo", 3, "src"], [1, "preview-tag"], [1, "font-display"], [1, "preview-body"], [1, "preview-cta-row"], [1, "preview-btn"], ["type", "button", 1, "preset-chip", 3, "click"], ["type", "button", 1, "btn", "btn-primary", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn-outline", 3, "click", "disabled"]], template: function SeletorIdentidadeVisualComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "button", 3);
      \u0275\u0275listener("click", function SeletorIdentidadeVisualComponent_Template_button_click_3_listener() {
        return ctx.onTogglePadrao(true);
      });
      \u0275\u0275elementStart(4, "strong");
      \u0275\u0275text(5, "Padr\xE3o Camora");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "span");
      \u0275\u0275text(7, "Usa a paleta oficial Camale\xE3o (#471CA8 / #884AB2 / #FF930A)");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "button", 3);
      \u0275\u0275listener("click", function SeletorIdentidadeVisualComponent_Template_button_click_8_listener() {
        return ctx.onTogglePadrao(false);
      });
      \u0275\u0275elementStart(9, "strong");
      \u0275\u0275text(10, "Personalizada (White-Label)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "span");
      \u0275\u0275text(12, "Defina logotipo e cores exclusivas da sua marca ou ONG");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "div", 4)(14, "span");
      \u0275\u0275text(15, "Sugest\xF5es r\xE1pidas:");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(16, SeletorIdentidadeVisualComponent_For_17_Template, 5, 7, "button", 5, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "div", 6)(19, "label", 7);
      \u0275\u0275text(20, "Logotipo (URL p\xFAblica ou upload de imagem)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(21, "div", 8)(22, "input", 9);
      \u0275\u0275twoWayListener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_22_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.model.logo, $event) || (ctx.model.logo = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_22_listener() {
        return ctx.emitChange();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "label", 10);
      \u0275\u0275text(24, " Enviar imagem ");
      \u0275\u0275elementStart(25, "input", 11);
      \u0275\u0275listener("change", function SeletorIdentidadeVisualComponent_Template_input_change_25_listener($event) {
        return ctx.onLogoUpload($event);
      });
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(26, "div", 12)(27, "div", 6)(28, "label");
      \u0275\u0275text(29, "Cor Principal (70%)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(30, "div", 13)(31, "input", 14);
      \u0275\u0275twoWayListener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_31_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.model.corPrincipal, $event) || (ctx.model.corPrincipal = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_31_listener() {
        return ctx.emitChange();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "input", 15);
      \u0275\u0275twoWayListener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_32_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.model.corPrincipal, $event) || (ctx.model.corPrincipal = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_32_listener() {
        return ctx.emitChange();
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(33, "div", 6)(34, "label");
      \u0275\u0275text(35, "Cor Car\xE1ter / Secund\xE1ria (20%)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "div", 13)(37, "input", 14);
      \u0275\u0275twoWayListener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_37_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.model.corSecundaria, $event) || (ctx.model.corSecundaria = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_37_listener() {
        return ctx.emitChange();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "input", 15);
      \u0275\u0275twoWayListener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_38_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.model.corSecundaria, $event) || (ctx.model.corSecundaria = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_38_listener() {
        return ctx.emitChange();
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(39, "div", 6)(40, "label");
      \u0275\u0275text(41, "Cor de Destaque (10%)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(42, "div", 13)(43, "input", 14);
      \u0275\u0275twoWayListener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_43_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.model.corDestaque, $event) || (ctx.model.corDestaque = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_43_listener() {
        return ctx.emitChange();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "input", 15);
      \u0275\u0275twoWayListener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_44_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.model.corDestaque, $event) || (ctx.model.corDestaque = $event);
        return $event;
      });
      \u0275\u0275listener("ngModelChange", function SeletorIdentidadeVisualComponent_Template_input_ngModelChange_44_listener() {
        return ctx.emitChange();
      });
      \u0275\u0275elementEnd()()()();
      \u0275\u0275template(45, SeletorIdentidadeVisualComponent_Conditional_45_Template, 5, 3, "div", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(46, "div", 17)(47, "div", 18)(48, "div", 19);
      \u0275\u0275element(49, "img", 20);
      \u0275\u0275elementStart(50, "div")(51, "span", 21);
      \u0275\u0275text(52, "Pr\xE9via White-Label");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "h4", 22);
      \u0275\u0275text(54);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(55, "div", 23)(56, "p");
      \u0275\u0275text(57, "Assim sua p\xE1gina p\xFAblica e os detalhes dos seus eventos ser\xE3o exibidos aos participantes na plataforma Camora.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "div", 24)(59, "span", 25);
      \u0275\u0275text(60, "Explorar Programa\xE7\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "span", 25);
      \u0275\u0275text(62, "Garantir Ingresso / Apoio");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275classProp("active", ctx.model.usarIdentidadePadrao);
      \u0275\u0275advance(5);
      \u0275\u0275classProp("active", !ctx.model.usarIdentidadePadrao);
      \u0275\u0275advance(8);
      \u0275\u0275repeater(ctx.presets);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.model.logo);
      \u0275\u0275advance(4);
      \u0275\u0275classProp("disabled-colors", ctx.model.usarIdentidadePadrao);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.model.corPrincipal);
      \u0275\u0275property("disabled", ctx.model.usarIdentidadePadrao);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.model.corPrincipal);
      \u0275\u0275property("disabled", ctx.model.usarIdentidadePadrao);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.model.corSecundaria);
      \u0275\u0275property("disabled", ctx.model.usarIdentidadePadrao);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.model.corSecundaria);
      \u0275\u0275property("disabled", ctx.model.usarIdentidadePadrao);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.model.corDestaque);
      \u0275\u0275property("disabled", ctx.model.usarIdentidadePadrao);
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.model.corDestaque);
      \u0275\u0275property("disabled", ctx.model.usarIdentidadePadrao);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showSaveButton ? 45 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275styleProp("background", "linear-gradient(135deg," + ctx.model.corPrincipal + "," + ctx.model.corSecundaria + ")");
      \u0275\u0275advance(2);
      \u0275\u0275property("src", ctx.model.logo || "assets/camora-chameleon.svg", \u0275\u0275sanitizeUrl);
      \u0275\u0275advance(2);
      \u0275\u0275styleProp("background", ctx.model.corDestaque);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.organizacaoNome);
      \u0275\u0275advance(5);
      \u0275\u0275styleProp("background", ctx.model.corPrincipal);
      \u0275\u0275advance(2);
      \u0275\u0275styleProp("background", ctx.model.corDestaque);
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel], styles: ["\n\n.identity-builder[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.4fr 1fr;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 960px) {\n  .identity-builder[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.builder-controls[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.mode-switch[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n@media (max-width: 640px) {\n  .mode-switch[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.mode-card[_ngcontent-%COMP%] {\n  text-align: left;\n  padding: 16px;\n  border-radius: var(--radius-md);\n  border: 2px solid var(--border-color);\n  background: #fff;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  transition: border-color 0.16s ease, background-color 0.16s ease;\n}\n.mode-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--text-main);\n  font-size: 0.96rem;\n}\n.mode-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--text-muted);\n  font-size: 0.82rem;\n}\n.mode-card.active[_ngcontent-%COMP%] {\n  border-color: var(--camora-primary);\n  background: var(--bg-subtle);\n}\n.presets-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.84rem;\n  color: var(--text-muted);\n}\n.preset-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 12px;\n  border-radius: 999px;\n  border: 1px solid var(--border-color);\n  background: #fff;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.preset-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  display: inline-block;\n}\n.preset-chip[_ngcontent-%COMP%]:hover {\n  border-color: var(--camora-primary);\n}\n.logo-input-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n}\n.upload-label[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.color-picker-row[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.color-picker-row[_ngcontent-%COMP%]   input[type=color][_ngcontent-%COMP%] {\n  width: 48px;\n  height: 42px;\n  padding: 3px;\n  cursor: pointer;\n}\n.disabled-colors[_ngcontent-%COMP%] {\n  opacity: 0.55;\n}\n.builder-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.live-preview[_ngcontent-%COMP%] {\n  overflow: hidden;\n  position: sticky;\n  top: 96px;\n}\n.preview-header[_ngcontent-%COMP%] {\n  padding: 24px 20px;\n  color: #fff;\n}\n.preview-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.preview-brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 58px;\n  height: 58px;\n  border-radius: 14px;\n  object-fit: cover;\n  background: rgba(255, 255, 255, 0.2);\n  padding: 3px;\n}\n.preview-brand[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  font-size: 1.75rem;\n  margin-top: 6px;\n}\n.preview-tag[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 3px 10px;\n  border-radius: 999px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  color: #fff;\n}\n.preview-body[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n.preview-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 16px;\n  font-size: 0.9rem;\n  color: var(--text-muted);\n}\n.preview-cta-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.preview-btn[_ngcontent-%COMP%] {\n  padding: 9px 16px;\n  border-radius: 999px;\n  color: #fff;\n  font-size: 0.82rem;\n  font-weight: 700;\n}\n/*# sourceMappingURL=seletor-identidade-visual.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SeletorIdentidadeVisualComponent, [{
    type: Component,
    args: [{ selector: "app-seletor-identidade-visual", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="identity-builder">\r
  <div class="builder-controls">\r
    <div class="mode-switch">\r
      <button\r
        type="button"\r
        class="mode-card"\r
        [class.active]="model.usarIdentidadePadrao"\r
        (click)="onTogglePadrao(true)">\r
        <strong>Padr\xE3o Camora</strong>\r
        <span>Usa a paleta oficial Camale\xE3o (#471CA8 / #884AB2 / #FF930A)</span>\r
      </button>\r
\r
      <button\r
        type="button"\r
        class="mode-card"\r
        [class.active]="!model.usarIdentidadePadrao"\r
        (click)="onTogglePadrao(false)">\r
        <strong>Personalizada (White-Label)</strong>\r
        <span>Defina logotipo e cores exclusivas da sua marca ou ONG</span>\r
      </button>\r
    </div>\r
\r
    <div class="presets-row">\r
      <span>Sugest\xF5es r\xE1pidas:</span>\r
      @for (p of presets; track p.nome) {\r
        <button type="button" class="preset-chip" (click)="aplicarPreset(p)">\r
          <i [style.background]="p.principal"></i>\r
          <i [style.background]="p.secundaria"></i>\r
          <i [style.background]="p.destaque"></i>\r
          {{ p.nome }}\r
        </button>\r
      }\r
    </div>\r
\r
    <div class="form-group">\r
      <label for="logoUrl">Logotipo (URL p\xFAblica ou upload de imagem)</label>\r
      <div class="logo-input-row">\r
        <input\r
          id="logoUrl"\r
          type="text"\r
          [(ngModel)]="model.logo"\r
          (ngModelChange)="emitChange()"\r
          placeholder="https://exemplo.com/logo.png" />\r
        <label class="btn btn-outline btn-sm upload-label">\r
          Enviar imagem\r
          <input type="file" accept="image/*" (change)="onLogoUpload($event)" hidden />\r
        </label>\r
      </div>\r
    </div>\r
\r
    <div class="form-grid-3" [class.disabled-colors]="model.usarIdentidadePadrao">\r
      <div class="form-group">\r
        <label>Cor Principal (70%)</label>\r
        <div class="color-picker-row">\r
          <input type="color" [(ngModel)]="model.corPrincipal" [disabled]="model.usarIdentidadePadrao" (ngModelChange)="emitChange()" />\r
          <input type="text" [(ngModel)]="model.corPrincipal" [disabled]="model.usarIdentidadePadrao" (ngModelChange)="emitChange()" />\r
        </div>\r
      </div>\r
\r
      <div class="form-group">\r
        <label>Cor Car\xE1ter / Secund\xE1ria (20%)</label>\r
        <div class="color-picker-row">\r
          <input type="color" [(ngModel)]="model.corSecundaria" [disabled]="model.usarIdentidadePadrao" (ngModelChange)="emitChange()" />\r
          <input type="text" [(ngModel)]="model.corSecundaria" [disabled]="model.usarIdentidadePadrao" (ngModelChange)="emitChange()" />\r
        </div>\r
      </div>\r
\r
      <div class="form-group">\r
        <label>Cor de Destaque (10%)</label>\r
        <div class="color-picker-row">\r
          <input type="color" [(ngModel)]="model.corDestaque" [disabled]="model.usarIdentidadePadrao" (ngModelChange)="emitChange()" />\r
          <input type="text" [(ngModel)]="model.corDestaque" [disabled]="model.usarIdentidadePadrao" (ngModelChange)="emitChange()" />\r
        </div>\r
      </div>\r
    </div>\r
\r
    @if (showSaveButton) {\r
      <div class="builder-actions">\r
        <button type="button" class="btn btn-primary" [disabled]="saving" (click)="onSubmit()">\r
          {{ saving ? 'Salvando...' : 'Salvar Identidade Visual' }}\r
        </button>\r
        <button type="button" class="btn btn-outline" [disabled]="saving" (click)="restaurarPadrao.emit()">\r
          Restaurar Padr\xE3o Camora\r
        </button>\r
      </div>\r
    }\r
  </div>\r
\r
  <!-- Pr\xE9-visualiza\xE7\xE3o ao vivo -->\r
  <div class="live-preview surface-card">\r
    <div class="preview-header" [style.background]="'linear-gradient(135deg,' + model.corPrincipal + ',' + model.corSecundaria + ')'">\r
      <div class="preview-brand">\r
        <img [src]="model.logo || 'assets/camora-chameleon.svg'" alt="Preview Logo" />\r
        <div>\r
          <span class="preview-tag" [style.background]="model.corDestaque">Pr\xE9via White-Label</span>\r
          <h4 class="font-display">{{ organizacaoNome }}</h4>\r
        </div>\r
      </div>\r
    </div>\r
    <div class="preview-body">\r
      <p>Assim sua p\xE1gina p\xFAblica e os detalhes dos seus eventos ser\xE3o exibidos aos participantes na plataforma Camora.</p>\r
      <div class="preview-cta-row">\r
        <span class="preview-btn" [style.background]="model.corPrincipal">Explorar Programa\xE7\xE3o</span>\r
        <span class="preview-btn" [style.background]="model.corDestaque">Garantir Ingresso / Apoio</span>\r
      </div>\r
    </div>\r
  </div>\r
</div>\r
`, styles: ["/* src/app/components/seletor-identidade-visual/seletor-identidade-visual.component.scss */\n.identity-builder {\n  display: grid;\n  grid-template-columns: 1.4fr 1fr;\n  gap: 24px;\n  align-items: start;\n}\n@media (max-width: 960px) {\n  .identity-builder {\n    grid-template-columns: 1fr;\n  }\n}\n.builder-controls {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n.mode-switch {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n@media (max-width: 640px) {\n  .mode-switch {\n    grid-template-columns: 1fr;\n  }\n}\n.mode-card {\n  text-align: left;\n  padding: 16px;\n  border-radius: var(--radius-md);\n  border: 2px solid var(--border-color);\n  background: #fff;\n  cursor: pointer;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  transition: border-color 0.16s ease, background-color 0.16s ease;\n}\n.mode-card strong {\n  color: var(--text-main);\n  font-size: 0.96rem;\n}\n.mode-card span {\n  color: var(--text-muted);\n  font-size: 0.82rem;\n}\n.mode-card.active {\n  border-color: var(--camora-primary);\n  background: var(--bg-subtle);\n}\n.presets-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  font-size: 0.84rem;\n  color: var(--text-muted);\n}\n.preset-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 6px 12px;\n  border-radius: 999px;\n  border: 1px solid var(--border-color);\n  background: #fff;\n  cursor: pointer;\n  font-size: 0.8rem;\n  font-weight: 600;\n}\n.preset-chip i {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  display: inline-block;\n}\n.preset-chip:hover {\n  border-color: var(--camora-primary);\n}\n.logo-input-row {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n}\n.upload-label {\n  white-space: nowrap;\n}\n.color-picker-row {\n  display: flex;\n  gap: 8px;\n  align-items: center;\n}\n.color-picker-row input[type=color] {\n  width: 48px;\n  height: 42px;\n  padding: 3px;\n  cursor: pointer;\n}\n.disabled-colors {\n  opacity: 0.55;\n}\n.builder-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.live-preview {\n  overflow: hidden;\n  position: sticky;\n  top: 96px;\n}\n.preview-header {\n  padding: 24px 20px;\n  color: #fff;\n}\n.preview-brand {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n}\n.preview-brand img {\n  width: 58px;\n  height: 58px;\n  border-radius: 14px;\n  object-fit: cover;\n  background: rgba(255, 255, 255, 0.2);\n  padding: 3px;\n}\n.preview-brand h4 {\n  font-size: 1.75rem;\n  margin-top: 6px;\n}\n.preview-tag {\n  display: inline-block;\n  padding: 3px 10px;\n  border-radius: 999px;\n  font-size: 0.72rem;\n  font-weight: 700;\n  text-transform: uppercase;\n  color: #fff;\n}\n.preview-body {\n  padding: 20px;\n}\n.preview-body p {\n  margin: 0 0 16px;\n  font-size: 0.9rem;\n  color: var(--text-muted);\n}\n.preview-cta-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.preview-btn {\n  padding: 9px 16px;\n  border-radius: 999px;\n  color: #fff;\n  font-size: 0.82rem;\n  font-weight: 700;\n}\n/*# sourceMappingURL=seletor-identidade-visual.component.css.map */\n"] }]
  }], null, { identidade: [{
    type: Input
  }], organizacaoNome: [{
    type: Input
  }], showSaveButton: [{
    type: Input
  }], saving: [{
    type: Input
  }], identidadeChange: [{
    type: Output
  }], salvar: [{
    type: Output
  }], restaurarPadrao: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SeletorIdentidadeVisualComponent, { className: "SeletorIdentidadeVisualComponent", filePath: "src/app/components/seletor-identidade-visual/seletor-identidade-visual.component.ts", lineNumber: 13 });
})();

// src/app/pages/identidade-visual/identidade-visual.page.ts
function IdentidadeVisualPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 6);
    \u0275\u0275element(1, "span", 8);
    \u0275\u0275text(2, " Carregando configura\xE7\xF5es visuais...");
    \u0275\u0275elementEnd();
  }
}
function IdentidadeVisualPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 7)(1, "app-seletor-identidade-visual", 9);
    \u0275\u0275listener("identidadeChange", function IdentidadeVisualPage_Conditional_13_Template_app_seletor_identidade_visual_identidadeChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.aoAlterarPreview($event));
    })("salvar", function IdentidadeVisualPage_Conditional_13_Template_app_seletor_identidade_visual_salvar_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.salvar($event));
    })("restaurarPadrao", function IdentidadeVisualPage_Conditional_13_Template_app_seletor_identidade_visual_restaurarPadrao_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.restaurarPadrao());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_2_0;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("identidade", ctx_r1.identidade())("organizacaoNome", ((tmp_2_0 = ctx_r1.auth.currentUser()) == null ? null : tmp_2_0.nome) || "Sua Organiza\xE7\xE3o")("saving", ctx_r1.saving());
  }
}
var IdentidadeVisualPage = class _IdentidadeVisualPage {
  auth = inject(AuthService);
  produtorService = inject(ProdutorService);
  ongService = inject(OngService);
  theme = inject(ThemeService);
  toast = inject(ToastService);
  loading = signal(true);
  saving = signal(false);
  identidade = signal(__spreadValues({}, CAMORA_DEFAULT_IDENTITY));
  ngOnInit() {
    const req$ = this.auth.userRole() === "ROLE_ONG" ? this.ongService.meuPerfil() : this.produtorService.meuPerfil();
    req$.subscribe({
      next: (perfil) => {
        const iv = perfil.identidadeVisual || __spreadValues({}, CAMORA_DEFAULT_IDENTITY);
        this.identidade.set(iv);
        this.theme.applyIdentity(iv);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
  aoAlterarPreview(iv) {
    this.identidade.set(iv);
    this.theme.applyIdentity(iv);
  }
  salvar(iv) {
    this.saving.set(true);
    const req$ = this.auth.userRole() === "ROLE_ONG" ? this.ongService.atualizarIdentidadeVisual(iv) : this.produtorService.atualizarIdentidadeVisual(iv);
    req$.subscribe({
      next: (updated) => {
        this.saving.set(false);
        this.identidade.set(updated);
        this.theme.applyIdentity(updated);
        this.auth.atualizarIdentidadeSessao(updated);
        this.toast.success("Identidade visual White-Label aplicada com sucesso!");
      },
      error: () => {
        this.saving.set(false);
        this.toast.error("Erro ao salvar identidade visual.");
      }
    });
  }
  restaurarPadrao() {
    this.saving.set(true);
    const req$ = this.auth.userRole() === "ROLE_ONG" ? this.ongService.restaurarIdentidadePadrao() : this.produtorService.restaurarIdentidadePadrao();
    req$.subscribe({
      next: (updated) => {
        this.saving.set(false);
        this.identidade.set(updated);
        this.theme.applyIdentity(updated);
        this.auth.atualizarIdentidadeSessao(updated);
        this.toast.success("Identidade padr\xE3o Camora restaurada!");
      },
      error: () => {
        this.saving.set(false);
        this.toast.error("Erro ao restaurar identidade padr\xE3o.");
      }
    });
  }
  static \u0275fac = function IdentidadeVisualPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _IdentidadeVisualPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _IdentidadeVisualPage, selectors: [["app-identidade-visual-page"]], decls: 14, vars: 1, consts: [[1, "wl-hero"], [1, "container", "hero-flex"], [1, "badge", "hero-tag"], [1, "font-display"], ["routerLink", "/area-criador", 1, "btn", "btn-ghost", "btn-sm"], [1, "container", "wl-body"], [1, "loader-bar"], [1, "surface-card", "wl-card"], [1, "spinner"], [3, "identidadeChange", "salvar", "restaurarPadrao", "identidade", "organizacaoNome", "saving"]], template: function IdentidadeVisualPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div")(3, "span", 2);
      \u0275\u0275text(4, "White-Label Camora");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 3);
      \u0275\u0275text(6, "Identidade Visual da Sua Marca");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8, "Personalize logotipo e paleta de cores (Principal, Car\xE1ter e Destaque) ou utilize o padr\xE3o oficial Camora.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "a", 4);
      \u0275\u0275text(10, "Voltar para \xC1rea do Criador");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "section", 5);
      \u0275\u0275template(12, IdentidadeVisualPage_Conditional_12_Template, 3, 0, "div", 6)(13, IdentidadeVisualPage_Conditional_13_Template, 2, 3, "div", 7);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(12);
      \u0275\u0275conditional(ctx.loading() ? 12 : 13);
    }
  }, dependencies: [CommonModule, RouterLink, SeletorIdentidadeVisualComponent], styles: ["\n\n.wl-hero[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  padding: 40px 0;\n  border-bottom: 4px solid var(--camora-accent);\n}\n.wl-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.7rem;\n  margin: 8px 0 6px;\n}\n.wl-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  opacity: 0.9;\n}\n.hero-tag[_ngcontent-%COMP%] {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.hero-flex[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.wl-body[_ngcontent-%COMP%] {\n  margin-top: 28px;\n}\n.wl-card[_ngcontent-%COMP%] {\n  padding: 28px;\n}\n/*# sourceMappingURL=identidade-visual.page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IdentidadeVisualPage, [{
    type: Component,
    args: [{ selector: "app-identidade-visual-page", standalone: true, imports: [CommonModule, RouterLink, SeletorIdentidadeVisualComponent], template: `<section class="wl-hero">\r
  <div class="container hero-flex">\r
    <div>\r
      <span class="badge hero-tag">White-Label Camora</span>\r
      <h1 class="font-display">Identidade Visual da Sua Marca</h1>\r
      <p>Personalize logotipo e paleta de cores (Principal, Car\xE1ter e Destaque) ou utilize o padr\xE3o oficial Camora.</p>\r
    </div>\r
    <a routerLink="/area-criador" class="btn btn-ghost btn-sm">Voltar para \xC1rea do Criador</a>\r
  </div>\r
</section>\r
\r
<section class="container wl-body">\r
  @if (loading()) {\r
    <div class="loader-bar"><span class="spinner"></span> Carregando configura\xE7\xF5es visuais...</div>\r
  } @else {\r
    <div class="surface-card wl-card">\r
      <app-seletor-identidade-visual\r
        [identidade]="identidade()"\r
        [organizacaoNome]="auth.currentUser()?.nome || 'Sua Organiza\xE7\xE3o'"\r
        [saving]="saving()"\r
        (identidadeChange)="aoAlterarPreview($event)"\r
        (salvar)="salvar($event)"\r
        (restaurarPadrao)="restaurarPadrao()"\r
      ></app-seletor-identidade-visual>\r
    </div>\r
  }\r
</section>\r
`, styles: ["/* src/app/pages/identidade-visual/identidade-visual.page.scss */\n.wl-hero {\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  padding: 40px 0;\n  border-bottom: 4px solid var(--camora-accent);\n}\n.wl-hero h1 {\n  font-size: 2.7rem;\n  margin: 8px 0 6px;\n}\n.wl-hero p {\n  margin: 0;\n  opacity: 0.9;\n}\n.hero-tag {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.hero-flex {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n.wl-body {\n  margin-top: 28px;\n}\n.wl-card {\n  padding: 28px;\n}\n/*# sourceMappingURL=identidade-visual.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(IdentidadeVisualPage, { className: "IdentidadeVisualPage", filePath: "src/app/pages/identidade-visual/identidade-visual.page.ts", lineNumber: 20 });
})();
export {
  IdentidadeVisualPage
};
//# sourceMappingURL=chunk-KY6DSDQS.js.map
