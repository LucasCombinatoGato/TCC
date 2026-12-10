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
  MinLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-WXOF6UBS.js";
import {
  CAMORA_DEFAULT_IDENTITY,
  CommonModule,
  Component,
  Router,
  RouterLink,
  ThemeService,
  __spreadValues,
  inject,
  setClassMetadata,
  signal,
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
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-OECZ42HB.js";

// src/app/pages/cadastro/cadastro.page.ts
var _forTrack0 = ($index, $item) => $item.id;
function CadastroPage_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8)(1, "label");
    \u0275\u0275text(2, "Descri\xE7\xE3o da Causa e Atua\xE7\xE3o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "textarea", 22);
    \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Conditional_33_Template_textarea_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.descricaoOng, $event) || (ctx_r1.descricaoOng = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.descricaoOng);
  }
}
function CadastroPage_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 8)(2, "label");
    \u0275\u0275text(3, "Telefone / WhatsApp");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Conditional_34_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.telefone, $event) || (ctx_r1.telefone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 8)(6, "label");
    \u0275\u0275text(7, "Redes Sociais");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 24);
    \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Conditional_34_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.redesSociais, $event) || (ctx_r1.redesSociais = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 8)(10, "label");
    \u0275\u0275text(11, "Site Oficial");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Conditional_34_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.site, $event) || (ctx_r1.site = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.telefone);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.redesSociais);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.site);
  }
}
function CadastroPage_Conditional_48_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 28);
    \u0275\u0275listener("click", function CadastroPage_Conditional_48_For_5_Template_button_click_0_listener() {
      const t_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleTematica(t_r5.id));
    });
    \u0275\u0275element(1, "i");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r5 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("selected", ctx_r1.tematicasSelecionadas().includes(t_r5.id));
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", t_r5.corHex || "#8338EC");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", t_r5.nome, " ");
  }
}
function CadastroPage_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17)(1, "label");
    \u0275\u0275text(2, "Selecione suas tem\xE1ticas de interesse (personaliza a ordem dos eventos):");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 26);
    \u0275\u0275repeaterCreate(4, CadastroPage_Conditional_48_For_5_Template, 3, 5, "button", 27, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.tematicas());
  }
}
function CadastroPage_Conditional_49_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 13)(1, "div", 8)(2, "label");
    \u0275\u0275text(3, "Cor Principal");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 31);
    \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Conditional_49_Conditional_4_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.identidade.corPrincipal, $event) || (ctx_r1.identidade.corPrincipal = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "div", 8)(6, "label");
    \u0275\u0275text(7, "Cor Secund\xE1ria");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Conditional_49_Conditional_4_Template_input_ngModelChange_8_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.identidade.corSecundaria, $event) || (ctx_r1.identidade.corSecundaria = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 8)(10, "label");
    \u0275\u0275text(11, "Cor Destaque");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 33);
    \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Conditional_49_Conditional_4_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.identidade.corDestaque, $event) || (ctx_r1.identidade.corDestaque = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.identidade.corPrincipal);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.identidade.corSecundaria);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.identidade.corDestaque);
  }
}
function CadastroPage_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 18)(1, "label", 29)(2, "input", 30);
    \u0275\u0275listener("change", function CadastroPage_Conditional_49_Template_input_change_2_listener($event) {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.identidade.usarIdentidadePadrao = !$event.target.checked);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275text(3, " Personalizar identidade visual agora (tamb\xE9m pode ser configurada depois) ");
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, CadastroPage_Conditional_49_Conditional_4_Template, 13, 3, "div", 13);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("checked", !ctx_r1.identidade.usarIdentidadePadrao);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!ctx_r1.identidade.usarIdentidadePadrao ? 4 : -1);
  }
}
var CadastroPage = class _CadastroPage {
  auth = inject(AuthService);
  tematicaService = inject(TematicaService);
  toast = inject(ToastService);
  theme = inject(ThemeService);
  router = inject(Router);
  tipo = signal("PRODUTOR");
  loading = signal(false);
  tematicas = signal([]);
  tematicasSelecionadas = signal([]);
  // Campos comuns
  email = "";
  senha = "";
  documento = "";
  // CPF ou CNPJ
  nome = "";
  // Nome ou Nome da Empresa / ONG
  descricaoOng = "";
  // Local
  cep = "";
  logradouro = "";
  numero = "";
  bairro = "";
  cidade = "";
  uf = "SP";
  // DadosContato
  telefone = "";
  redesSociais = "";
  site = "";
  // White-label inicial
  identidade = __spreadValues({}, CAMORA_DEFAULT_IDENTITY);
  ngOnInit() {
    this.tematicaService.listarTodas().subscribe({
      next: (list) => this.tematicas.set(list),
      error: () => {
      }
    });
  }
  toggleTematica(id) {
    this.tematicasSelecionadas.update((curr) => curr.includes(id) ? curr.filter((item) => item !== id) : [...curr, id]);
  }
  cadastrar() {
    if (!this.nome.trim() || !this.email.trim() || !this.senha || !this.documento.trim()) {
      this.toast.error("Preencha todos os campos obrigat\xF3rios.");
      return;
    }
    const local = {
      cep: this.cep.trim(),
      tipoLogradouro: "Rua",
      logradouro: this.logradouro.trim(),
      numero: this.numero.trim(),
      bairro: this.bairro.trim(),
      cidade: this.cidade.trim(),
      uf: this.uf.trim().toUpperCase()
    };
    const dadosContato = {
      email: this.email.trim(),
      telefone: this.telefone.trim(),
      redesSociais: this.redesSociais.trim(),
      site: this.site.trim()
    };
    this.loading.set(true);
    if (this.tipo() === "PRODUTOR") {
      this.auth.registrarProdutor({
        cnpj: this.documento.trim(),
        nomeEmpresa: this.nome.trim(),
        email: this.email.trim(),
        senha: this.senha,
        local,
        dadosContato,
        identidadeVisual: this.identidade
      }).subscribe({
        next: (res) => this.concluir(res.identidadeVisual, "/area-criador"),
        error: (err) => this.tratarErro(err)
      });
    } else if (this.tipo() === "ONG") {
      this.auth.registrarOng({
        cnpj: this.documento.trim(),
        nome: this.nome.trim(),
        descricao: this.descricaoOng.trim(),
        email: this.email.trim(),
        senha: this.senha,
        local,
        dadosContato,
        identidadeVisual: this.identidade
      }).subscribe({
        next: (res) => this.concluir(res.identidadeVisual, "/area-criador"),
        error: (err) => this.tratarErro(err)
      });
    } else {
      this.auth.registrarUsuario({
        cpf: this.documento.trim(),
        nome: this.nome.trim(),
        email: this.email.trim(),
        senha: this.senha,
        local,
        tematicasPreferidasIds: this.tematicasSelecionadas()
      }).subscribe({
        next: () => this.concluir(null, "/eventos"),
        error: (err) => this.tratarErro(err)
      });
    }
  }
  concluir(iv, rota) {
    this.loading.set(false);
    if (iv)
      this.theme.applyIdentity(iv);
    this.toast.success("Conta criada com sucesso!");
    this.router.navigate([rota]);
  }
  tratarErro(err) {
    this.loading.set(false);
    this.toast.error(err?.error?.mensagem || "N\xE3o foi poss\xEDvel concluir o cadastro.");
  }
  static \u0275fac = function CadastroPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CadastroPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CadastroPage, selectors: [["app-cadastro-page"]], decls: 56, vars: 22, consts: [[1, "cadastro-shell", "container"], [1, "cadastro-card", "surface-card"], [1, "cadastro-head"], [1, "font-display"], [1, "profile-tabs"], ["type", "button", 3, "click"], [1, "cadastro-form", 3, "ngSubmit"], [1, "form-grid-2"], [1, "form-group"], ["type", "text", "name", "nome", "required", "", "placeholder", "Nome oficial", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "documento", "required", "", 3, "ngModelChange", "ngModel", "placeholder"], ["type", "email", "name", "email", "required", "", "placeholder", "contato@organizacao.com", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "senha", "required", "", "minlength", "6", "placeholder", "M\xEDnimo 6 caracteres", 3, "ngModelChange", "ngModel"], [1, "form-grid-3"], ["type", "text", "name", "cep", "placeholder", "01310-100", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "cidade", "placeholder", "S\xE3o Paulo", 3, "ngModelChange", "ngModel"], ["type", "text", "maxlength", "2", "name", "uf", "placeholder", "SP", 3, "ngModelChange", "ngModel"], [1, "prefs-box"], [1, "wl-quick-box"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], [1, "auth-footer"], ["routerLink", "/login"], ["name", "descricaoOng", "rows", "3", "placeholder", "Descreva os projetos e objetivos da ONG...", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "telefone", "placeholder", "(11) 99999-0000", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "redesSociais", "placeholder", "@camora.oficial", 3, "ngModelChange", "ngModel"], ["type", "url", "name", "site", "placeholder", "https://...", 3, "ngModelChange", "ngModel"], [1, "prefs-chips"], ["type", "button", 1, "pref-chip", 3, "selected"], ["type", "button", 1, "pref-chip", 3, "click"], [1, "checkbox-row"], ["type", "checkbox", 3, "change", "checked"], ["type", "color", "name", "corP", 3, "ngModelChange", "ngModel"], ["type", "color", "name", "corS", 3, "ngModelChange", "ngModel"], ["type", "color", "name", "corD", 3, "ngModelChange", "ngModel"]], template: function CadastroPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2)(3, "h1", 3);
      \u0275\u0275text(4, "Crie sua conta na Camora");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "p");
      \u0275\u0275text(6, "Escolha o perfil ideal para divulgar eventos, organizar a\xE7\xF5es sociais ou descobrir experi\xEAncias.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "div", 4)(8, "button", 5);
      \u0275\u0275listener("click", function CadastroPage_Template_button_click_8_listener() {
        return ctx.tipo.set("PRODUTOR");
      });
      \u0275\u0275text(9, " Produtor de Eventos ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "button", 5);
      \u0275\u0275listener("click", function CadastroPage_Template_button_click_10_listener() {
        return ctx.tipo.set("ONG");
      });
      \u0275\u0275text(11, " ONG / A\xE7\xE3o Social ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "button", 5);
      \u0275\u0275listener("click", function CadastroPage_Template_button_click_12_listener() {
        return ctx.tipo.set("USUARIO");
      });
      \u0275\u0275text(13, " Usu\xE1rio Explorador ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "form", 6);
      \u0275\u0275listener("ngSubmit", function CadastroPage_Template_form_ngSubmit_14_listener() {
        return ctx.cadastrar();
      });
      \u0275\u0275elementStart(15, "div", 7)(16, "div", 8)(17, "label");
      \u0275\u0275text(18);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "input", 9);
      \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Template_input_ngModelChange_19_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.nome, $event) || (ctx.nome = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div", 8)(21, "label");
      \u0275\u0275text(22);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "input", 10);
      \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Template_input_ngModelChange_23_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.documento, $event) || (ctx.documento = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(24, "div", 7)(25, "div", 8)(26, "label");
      \u0275\u0275text(27, "E-mail *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "input", 11);
      \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Template_input_ngModelChange_28_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "div", 8)(30, "label");
      \u0275\u0275text(31, "Senha *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "input", 12);
      \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Template_input_ngModelChange_32_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.senha, $event) || (ctx.senha = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(33, CadastroPage_Conditional_33_Template, 4, 1, "div", 8)(34, CadastroPage_Conditional_34_Template, 13, 3, "div", 13);
      \u0275\u0275elementStart(35, "div", 13)(36, "div", 8)(37, "label");
      \u0275\u0275text(38, "CEP");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "input", 14);
      \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Template_input_ngModelChange_39_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.cep, $event) || (ctx.cep = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(40, "div", 8)(41, "label");
      \u0275\u0275text(42, "Cidade");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(43, "input", 15);
      \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Template_input_ngModelChange_43_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.cidade, $event) || (ctx.cidade = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(44, "div", 8)(45, "label");
      \u0275\u0275text(46, "UF");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "input", 16);
      \u0275\u0275twoWayListener("ngModelChange", function CadastroPage_Template_input_ngModelChange_47_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.uf, $event) || (ctx.uf = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(48, CadastroPage_Conditional_48_Template, 6, 0, "div", 17)(49, CadastroPage_Conditional_49_Template, 5, 2, "div", 18);
      \u0275\u0275elementStart(50, "button", 19);
      \u0275\u0275text(51);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(52, "p", 20);
      \u0275\u0275text(53, " J\xE1 possui cadastro? ");
      \u0275\u0275elementStart(54, "a", 21);
      \u0275\u0275text(55, "Entrar na minha conta");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(8);
      \u0275\u0275classProp("active", ctx.tipo() === "PRODUTOR");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.tipo() === "ONG");
      \u0275\u0275advance(2);
      \u0275\u0275classProp("active", ctx.tipo() === "USUARIO");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate(ctx.tipo() === "PRODUTOR" ? "Nome da Empresa *" : ctx.tipo() === "ONG" ? "Nome da ONG *" : "Nome Completo *");
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.nome);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.tipo() === "USUARIO" ? "CPF *" : "CNPJ *");
      \u0275\u0275advance();
      \u0275\u0275twoWayProperty("ngModel", ctx.documento);
      \u0275\u0275property("placeholder", ctx.tipo() === "USUARIO" ? "000.000.000-00" : "00.000.000/0001-00");
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.email);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.senha);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.tipo() === "ONG" ? 33 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.tipo() !== "USUARIO" ? 34 : -1);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.cep);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.cidade);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.uf);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.tipo() === "USUARIO" && ctx.tematicas().length > 0 ? 48 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.tipo() !== "USUARIO" ? 49 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.loading() ? "Criando conta..." : "Concluir Cadastro", " ");
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MinLengthValidator, MaxLengthValidator, NgModel, NgForm, RouterLink], styles: ["\n\n.cadastro-shell[_ngcontent-%COMP%] {\n  padding: 40px 0;\n  display: flex;\n  justify-content: center;\n}\n.cadastro-card[_ngcontent-%COMP%] {\n  width: min(820px, 100%);\n  padding: 32px;\n  display: flex;\n  flex-direction: column;\n  gap: 22px;\n}\n.cadastro-head[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  color: var(--camora-primary);\n  margin: 8px 0 6px;\n}\n.cadastro-head[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--text-muted);\n}\n.tag[_ngcontent-%COMP%] {\n  background: var(--bg-subtle);\n  color: var(--camora-primary);\n}\n.profile-tabs[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}\n@media (max-width: 640px) {\n  .profile-tabs[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.profile-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  padding: 12px;\n  border-radius: var(--radius-sm);\n  border: 2px solid var(--border-color);\n  background: #fff;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  transition: all 0.16s ease;\n}\n.profile-tabs[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  border-color: var(--camora-primary);\n  background: var(--camora-primary);\n  color: #fff;\n}\n.cadastro-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.prefs-box[_ngcontent-%COMP%], \n.wl-quick-box[_ngcontent-%COMP%] {\n  background: #FAF8FE;\n  border: 1px solid var(--border-color);\n  border-radius: var(--radius-sm);\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.prefs-box[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], \n.wl-quick-box[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-size: 0.88rem;\n}\n.prefs-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.pref-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 7px 14px;\n  border-radius: 999px;\n  border: 1.5px solid var(--border-color);\n  background: #fff;\n  cursor: pointer;\n  font-weight: 600;\n  font-size: 0.84rem;\n}\n.pref-chip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n}\n.pref-chip.selected[_ngcontent-%COMP%] {\n  border-color: var(--camora-primary);\n  background: var(--camora-primary);\n  color: #fff;\n}\n.checkbox-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  cursor: pointer;\n}\n.checkbox-row[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n}\n.auth-footer[_ngcontent-%COMP%] {\n  text-align: center;\n  margin: 0;\n  font-size: 0.9rem;\n  color: var(--text-muted);\n}\n.auth-footer[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--camora-primary);\n  font-weight: 700;\n}\n/*# sourceMappingURL=cadastro.page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CadastroPage, [{
    type: Component,
    args: [{ selector: "app-cadastro-page", standalone: true, imports: [CommonModule, FormsModule, RouterLink], template: `<section class="cadastro-shell container">\r
  <div class="cadastro-card surface-card">\r
    <div class="cadastro-head">\r
      <h1 class="font-display">Crie sua conta na Camora</h1>\r
      <p>Escolha o perfil ideal para divulgar eventos, organizar a\xE7\xF5es sociais ou descobrir experi\xEAncias.</p>\r
    </div>\r
\r
    <div class="profile-tabs">\r
      <button type="button" [class.active]="tipo() === 'PRODUTOR'" (click)="tipo.set('PRODUTOR')">\r
        Produtor de Eventos\r
      </button>\r
      <button type="button" [class.active]="tipo() === 'ONG'" (click)="tipo.set('ONG')">\r
        ONG / A\xE7\xE3o Social\r
      </button>\r
      <button type="button" [class.active]="tipo() === 'USUARIO'" (click)="tipo.set('USUARIO')">\r
        Usu\xE1rio Explorador\r
      </button>\r
    </div>\r
\r
    <form class="cadastro-form" (ngSubmit)="cadastrar()">\r
      <div class="form-grid-2">\r
        <div class="form-group">\r
          <label>{{ tipo() === 'PRODUTOR' ? 'Nome da Empresa *' : (tipo() === 'ONG' ? 'Nome da ONG *' : 'Nome Completo *') }}</label>\r
          <input type="text" [(ngModel)]="nome" name="nome" required placeholder="Nome oficial" />\r
        </div>\r
\r
        <div class="form-group">\r
          <label>{{ tipo() === 'USUARIO' ? 'CPF *' : 'CNPJ *' }}</label>\r
          <input\r
            type="text"\r
            [(ngModel)]="documento"\r
            name="documento"\r
            required\r
            [placeholder]="tipo() === 'USUARIO' ? '000.000.000-00' : '00.000.000/0001-00'"\r
          />\r
        </div>\r
      </div>\r
\r
      <div class="form-grid-2">\r
        <div class="form-group">\r
          <label>E-mail *</label>\r
          <input type="email" [(ngModel)]="email" name="email" required placeholder="contato@organizacao.com" />\r
        </div>\r
        <div class="form-group">\r
          <label>Senha *</label>\r
          <input type="password" [(ngModel)]="senha" name="senha" required minlength="6" placeholder="M\xEDnimo 6 caracteres" />\r
        </div>\r
      </div>\r
\r
      @if (tipo() === 'ONG') {\r
        <div class="form-group">\r
          <label>Descri\xE7\xE3o da Causa e Atua\xE7\xE3o</label>\r
          <textarea [(ngModel)]="descricaoOng" name="descricaoOng" rows="3" placeholder="Descreva os projetos e objetivos da ONG..."></textarea>\r
        </div>\r
      }\r
\r
      @if (tipo() !== 'USUARIO') {\r
        <div class="form-grid-3">\r
          <div class="form-group">\r
            <label>Telefone / WhatsApp</label>\r
            <input type="text" [(ngModel)]="telefone" name="telefone" placeholder="(11) 99999-0000" />\r
          </div>\r
          <div class="form-group">\r
            <label>Redes Sociais</label>\r
            <input type="text" [(ngModel)]="redesSociais" name="redesSociais" placeholder="@camora.oficial" />\r
          </div>\r
          <div class="form-group">\r
            <label>Site Oficial</label>\r
            <input type="url" [(ngModel)]="site" name="site" placeholder="https://..." />\r
          </div>\r
        </div>\r
      }\r
\r
      <div class="form-grid-3">\r
        <div class="form-group">\r
          <label>CEP</label>\r
          <input type="text" [(ngModel)]="cep" name="cep" placeholder="01310-100" />\r
        </div>\r
        <div class="form-group">\r
          <label>Cidade</label>\r
          <input type="text" [(ngModel)]="cidade" name="cidade" placeholder="S\xE3o Paulo" />\r
        </div>\r
        <div class="form-group">\r
          <label>UF</label>\r
          <input type="text" maxlength="2" [(ngModel)]="uf" name="uf" placeholder="SP" />\r
        </div>\r
      </div>\r
\r
      @if (tipo() === 'USUARIO' && tematicas().length > 0) {\r
        <div class="prefs-box">\r
          <label>Selecione suas tem\xE1ticas de interesse (personaliza a ordem dos eventos):</label>\r
          <div class="prefs-chips">\r
            @for (t of tematicas(); track t.id) {\r
              <button\r
                type="button"\r
                class="pref-chip"\r
                [class.selected]="tematicasSelecionadas().includes(t.id)"\r
                (click)="toggleTematica(t.id)">\r
                <i [style.background]="t.corHex || '#8338EC'"></i>\r
                {{ t.nome }}\r
              </button>\r
            }\r
          </div>\r
        </div>\r
      }\r
\r
      @if (tipo() !== 'USUARIO') {\r
        <div class="wl-quick-box">\r
          <label class="checkbox-row">\r
            <input type="checkbox" [checked]="!identidade.usarIdentidadePadrao" (change)="identidade.usarIdentidadePadrao = !$any($event.target).checked" />\r
            Personalizar identidade visual agora (tamb\xE9m pode ser configurada depois)\r
          </label>\r
          @if (!identidade.usarIdentidadePadrao) {\r
            <div class="form-grid-3">\r
              <div class="form-group">\r
                <label>Cor Principal</label>\r
                <input type="color" [(ngModel)]="identidade.corPrincipal" name="corP" />\r
              </div>\r
              <div class="form-group">\r
                <label>Cor Secund\xE1ria</label>\r
                <input type="color" [(ngModel)]="identidade.corSecundaria" name="corS" />\r
              </div>\r
              <div class="form-group">\r
                <label>Cor Destaque</label>\r
                <input type="color" [(ngModel)]="identidade.corDestaque" name="corD" />\r
              </div>\r
            </div>\r
          }\r
        </div>\r
      }\r
\r
      <button type="submit" class="btn btn-primary" [disabled]="loading()">\r
        {{ loading() ? 'Criando conta...' : 'Concluir Cadastro' }}\r
      </button>\r
    </form>\r
\r
    <p class="auth-footer">\r
      J\xE1 possui cadastro? <a routerLink="/login">Entrar na minha conta</a>\r
    </p>\r
  </div>\r
</section>\r
`, styles: ["/* src/app/pages/cadastro/cadastro.page.scss */\n.cadastro-shell {\n  padding: 40px 0;\n  display: flex;\n  justify-content: center;\n}\n.cadastro-card {\n  width: min(820px, 100%);\n  padding: 32px;\n  display: flex;\n  flex-direction: column;\n  gap: 22px;\n}\n.cadastro-head h1 {\n  font-size: 2.4rem;\n  color: var(--camora-primary);\n  margin: 8px 0 6px;\n}\n.cadastro-head p {\n  margin: 0;\n  color: var(--text-muted);\n}\n.tag {\n  background: var(--bg-subtle);\n  color: var(--camora-primary);\n}\n.profile-tabs {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}\n@media (max-width: 640px) {\n  .profile-tabs {\n    grid-template-columns: 1fr;\n  }\n}\n.profile-tabs button {\n  padding: 12px;\n  border-radius: var(--radius-sm);\n  border: 2px solid var(--border-color);\n  background: #fff;\n  font-weight: 700;\n  color: var(--text-muted);\n  cursor: pointer;\n  transition: all 0.16s ease;\n}\n.profile-tabs button.active {\n  border-color: var(--camora-primary);\n  background: var(--camora-primary);\n  color: #fff;\n}\n.cadastro-form {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.prefs-box,\n.wl-quick-box {\n  background: #FAF8FE;\n  border: 1px solid var(--border-color);\n  border-radius: var(--radius-sm);\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.prefs-box label,\n.wl-quick-box label {\n  font-weight: 600;\n  font-size: 0.88rem;\n}\n.prefs-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.pref-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 7px 14px;\n  border-radius: 999px;\n  border: 1.5px solid var(--border-color);\n  background: #fff;\n  cursor: pointer;\n  font-weight: 600;\n  font-size: 0.84rem;\n}\n.pref-chip i {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n}\n.pref-chip.selected {\n  border-color: var(--camora-primary);\n  background: var(--camora-primary);\n  color: #fff;\n}\n.checkbox-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  cursor: pointer;\n}\n.checkbox-row input {\n  width: 18px;\n  height: 18px;\n}\n.auth-footer {\n  text-align: center;\n  margin: 0;\n  font-size: 0.9rem;\n  color: var(--text-muted);\n}\n.auth-footer a {\n  color: var(--camora-primary);\n  font-weight: 700;\n}\n/*# sourceMappingURL=cadastro.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CadastroPage, { className: "CadastroPage", filePath: "src/app/pages/cadastro/cadastro.page.ts", lineNumber: 24 });
})();
export {
  CadastroPage
};
//# sourceMappingURL=chunk-4K5FJPNH.js.map
