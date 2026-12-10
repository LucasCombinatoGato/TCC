import {
  EventoCardComponent
} from "./chunk-4QN46LHP.js";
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
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  RequiredValidator,
  ɵNgNoValidate
} from "./chunk-WXOF6UBS.js";
import {
  EventoService
} from "./chunk-CO56TYZG.js";
import {
  ActivatedRoute,
  CommonModule,
  Component,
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
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-OECZ42HB.js";

// src/app/pages/perfil-produtor/perfil-produtor.page.ts
var _forTrack0 = ($index, $item) => $item.id;
function PerfilProdutorPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 6);
    \u0275\u0275text(1, "Personalizar White-Label");
    \u0275\u0275elementEnd();
  }
}
function PerfilProdutorPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275element(1, "span", 10);
    \u0275\u0275text(2, " Carregando perfil...");
    \u0275\u0275elementEnd();
  }
}
function PerfilProdutorPage_Conditional_14_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p")(1, "strong");
    \u0275\u0275text(2, "Telefone:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.produtor.dadosContato == null ? null : ctx_r0.produtor.dadosContato.telefone, "");
  }
}
function PerfilProdutorPage_Conditional_14_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p")(1, "strong");
    \u0275\u0275text(2, "Redes Sociais:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.produtor.dadosContato == null ? null : ctx_r0.produtor.dadosContato.redesSociais, "");
  }
}
function PerfilProdutorPage_Conditional_14_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p")(1, "strong");
    \u0275\u0275text(2, "Site:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "a", 15);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275property("href", ctx_r0.produtor.dadosContato == null ? null : ctx_r0.produtor.dadosContato.site, \u0275\u0275sanitizeUrl);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.produtor.dadosContato == null ? null : ctx_r0.produtor.dadosContato.site);
  }
}
function PerfilProdutorPage_Conditional_14_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 13)(1, "h3");
    \u0275\u0275text(2, "Nenhum evento publicado no momento");
    \u0275\u0275elementEnd()();
  }
}
function PerfilProdutorPage_Conditional_14_Conditional_17_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-evento-card", 16);
  }
  if (rf & 2) {
    const ev_r2 = ctx.$implicit;
    \u0275\u0275property("evento", ev_r2);
  }
}
function PerfilProdutorPage_Conditional_14_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 14);
    \u0275\u0275repeaterCreate(1, PerfilProdutorPage_Conditional_14_Conditional_17_For_2_Template, 1, 1, "app-evento-card", 16, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.eventosPublicos());
  }
}
function PerfilProdutorPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "h2", 5);
    \u0275\u0275text(2, "Informa\xE7\xF5es e Contato");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p")(4, "strong");
    \u0275\u0275text(5, "CNPJ:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p")(8, "strong");
    \u0275\u0275text(9, "E-mail:");
    \u0275\u0275elementEnd();
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275template(11, PerfilProdutorPage_Conditional_14_Conditional_11_Template, 4, 1, "p")(12, PerfilProdutorPage_Conditional_14_Conditional_12_Template, 4, 1, "p")(13, PerfilProdutorPage_Conditional_14_Conditional_13_Template, 5, 2, "p");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "h2", 12);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275template(16, PerfilProdutorPage_Conditional_14_Conditional_16_Template, 3, 0, "div", 13)(17, PerfilProdutorPage_Conditional_14_Conditional_17_Template, 3, 0, "div", 14);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r0.produtor.cnpj, "");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", (ctx_r0.produtor.dadosContato == null ? null : ctx_r0.produtor.dadosContato.email) || ctx_r0.produtor.email, "");
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r0.produtor.dadosContato == null ? null : ctx_r0.produtor.dadosContato.telefone) ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r0.produtor.dadosContato == null ? null : ctx_r0.produtor.dadosContato.redesSociais) ? 12 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional((ctx_r0.produtor.dadosContato == null ? null : ctx_r0.produtor.dadosContato.site) ? 13 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Eventos Publicados por ", ctx_r0.produtor.nomeEmpresa, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.eventosPublicos().length === 0 ? 16 : 17);
  }
}
function PerfilProdutorPage_Conditional_15_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 19)(1, "label");
    \u0275\u0275text(2, "Descri\xE7\xE3o Institucional");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "textarea", 33);
    \u0275\u0275twoWayListener("ngModelChange", function PerfilProdutorPage_Conditional_15_Conditional_12_Template_textarea_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r0.descricao, $event) || (ctx_r0.descricao = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.descricao);
  }
}
function PerfilProdutorPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 17);
    \u0275\u0275listener("ngSubmit", function PerfilProdutorPage_Conditional_15_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.salvar());
    });
    \u0275\u0275elementStart(1, "h2", 5);
    \u0275\u0275text(2, "Atualizar Informa\xE7\xF5es da Organiza\xE7\xE3o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 18)(4, "div", 19)(5, "label");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function PerfilProdutorPage_Conditional_15_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.nome, $event) || (ctx_r0.nome = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 19)(9, "label");
    \u0275\u0275text(10, "E-mail de Contato P\xFAblico");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "input", 21);
    \u0275\u0275twoWayListener("ngModelChange", function PerfilProdutorPage_Conditional_15_Template_input_ngModelChange_11_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.contatoEmail, $event) || (ctx_r0.contatoEmail = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(12, PerfilProdutorPage_Conditional_15_Conditional_12_Template, 4, 1, "div", 19);
    \u0275\u0275elementStart(13, "div", 22)(14, "div", 19)(15, "label");
    \u0275\u0275text(16, "Telefone");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "input", 23);
    \u0275\u0275twoWayListener("ngModelChange", function PerfilProdutorPage_Conditional_15_Template_input_ngModelChange_17_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.telefone, $event) || (ctx_r0.telefone = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "div", 19)(19, "label");
    \u0275\u0275text(20, "Redes Sociais");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 24);
    \u0275\u0275twoWayListener("ngModelChange", function PerfilProdutorPage_Conditional_15_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.redesSociais, $event) || (ctx_r0.redesSociais = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(22, "div", 19)(23, "label");
    \u0275\u0275text(24, "Site Oficial");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "input", 25);
    \u0275\u0275twoWayListener("ngModelChange", function PerfilProdutorPage_Conditional_15_Template_input_ngModelChange_25_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.site, $event) || (ctx_r0.site = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(26, "div", 22)(27, "div", 19)(28, "label");
    \u0275\u0275text(29, "CEP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "input", 26);
    \u0275\u0275twoWayListener("ngModelChange", function PerfilProdutorPage_Conditional_15_Template_input_ngModelChange_30_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.cep, $event) || (ctx_r0.cep = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(31, "div", 19)(32, "label");
    \u0275\u0275text(33, "Logradouro");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "input", 27);
    \u0275\u0275twoWayListener("ngModelChange", function PerfilProdutorPage_Conditional_15_Template_input_ngModelChange_34_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.logradouro, $event) || (ctx_r0.logradouro = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 19)(36, "label");
    \u0275\u0275text(37, "N\xFAmero");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "input", 28);
    \u0275\u0275twoWayListener("ngModelChange", function PerfilProdutorPage_Conditional_15_Template_input_ngModelChange_38_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.numero, $event) || (ctx_r0.numero = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(39, "div", 22)(40, "div", 19)(41, "label");
    \u0275\u0275text(42, "Bairro");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(43, "input", 29);
    \u0275\u0275twoWayListener("ngModelChange", function PerfilProdutorPage_Conditional_15_Template_input_ngModelChange_43_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.bairro, $event) || (ctx_r0.bairro = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(44, "div", 19)(45, "label");
    \u0275\u0275text(46, "Cidade");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(47, "input", 30);
    \u0275\u0275twoWayListener("ngModelChange", function PerfilProdutorPage_Conditional_15_Template_input_ngModelChange_47_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.cidade, $event) || (ctx_r0.cidade = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(48, "div", 19)(49, "label");
    \u0275\u0275text(50, "UF");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "input", 31);
    \u0275\u0275twoWayListener("ngModelChange", function PerfilProdutorPage_Conditional_15_Template_input_ngModelChange_51_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.uf, $event) || (ctx_r0.uf = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(52, "div")(53, "button", 32);
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.auth.userRole() === "ROLE_ONG" ? "Nome da ONG" : "Nome da Empresa / Produtora");
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.nome);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.contatoEmail);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.auth.userRole() === "ROLE_ONG" ? 12 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.telefone);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.redesSociais);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.site);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.cep);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.logradouro);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.numero);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.bairro);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.cidade);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.uf);
    \u0275\u0275advance(2);
    \u0275\u0275property("disabled", ctx_r0.saving());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.saving() ? "Salvando..." : "Salvar Perfil", " ");
  }
}
var PerfilProdutorPage = class _PerfilProdutorPage {
  route = inject(ActivatedRoute);
  produtorService = inject(ProdutorService);
  ongService = inject(OngService);
  eventoService = inject(EventoService);
  auth = inject(AuthService);
  theme = inject(ThemeService);
  toast = inject(ToastService);
  loading = signal(true);
  saving = signal(false);
  modoPublico = signal(false);
  eventosPublicos = signal([]);
  produtor = null;
  ong = null;
  nome = "";
  descricao = "";
  contatoEmail = "";
  telefone = "";
  redesSociais = "";
  site = "";
  cep = "";
  logradouro = "";
  numero = "";
  bairro = "";
  cidade = "";
  uf = "";
  ngOnInit() {
    const publicId = this.route.snapshot.paramMap.get("id");
    if (publicId) {
      this.modoPublico.set(true);
      const id = Number(publicId);
      this.produtorService.buscarPorId(id).subscribe({
        next: (p) => {
          this.produtor = p;
          this.theme.applyIdentity(p.identidadeVisual);
          this.preencherFormulario(p.nomeEmpresa, "", p.dadosContato, p.local);
          this.eventoService.listarPublicos({ produtorId: p.id }).subscribe({
            next: (evs) => this.eventosPublicos.set(evs)
          });
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.toast.error("Produtor n\xE3o encontrado.");
        }
      });
      return;
    }
    if (this.auth.userRole() === "ROLE_ONG") {
      this.ongService.meuPerfil().subscribe({
        next: (o) => {
          this.ong = o;
          this.theme.applyIdentity(o.identidadeVisual);
          this.preencherFormulario(o.nome, o.descricao || "", o.dadosContato, o.local);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
    } else {
      this.produtorService.meuPerfil().subscribe({
        next: (p) => {
          this.produtor = p;
          this.theme.applyIdentity(p.identidadeVisual);
          this.preencherFormulario(p.nomeEmpresa, "", p.dadosContato, p.local);
          this.loading.set(false);
        },
        error: () => this.loading.set(false)
      });
    }
  }
  ngOnDestroy() {
    if (this.modoPublico()) {
      this.theme.resetToDefault();
    }
  }
  salvar() {
    const dadosContato = {
      email: this.contatoEmail.trim(),
      telefone: this.telefone.trim(),
      redesSociais: this.redesSociais.trim(),
      site: this.site.trim()
    };
    const local = {
      cep: this.cep.trim(),
      tipoLogradouro: "Rua",
      logradouro: this.logradouro.trim(),
      numero: this.numero.trim(),
      bairro: this.bairro.trim(),
      cidade: this.cidade.trim(),
      uf: this.uf.trim().toUpperCase()
    };
    this.saving.set(true);
    if (this.auth.userRole() === "ROLE_ONG") {
      this.ongService.atualizarMeuPerfil({
        nome: this.nome.trim(),
        descricao: this.descricao.trim(),
        dadosContato,
        local
      }).subscribe({
        next: (res) => {
          this.ong = res;
          this.saving.set(false);
          this.auth.atualizarIdentidadeSessao(res.identidadeVisual || this.theme.activeIdentity(), res.nome);
          this.toast.success("Perfil da ONG atualizado!");
        },
        error: () => {
          this.saving.set(false);
          this.toast.error("Erro ao salvar perfil.");
        }
      });
    } else {
      this.produtorService.atualizarMeuPerfil({
        nomeEmpresa: this.nome.trim(),
        dadosContato,
        local
      }).subscribe({
        next: (res) => {
          this.produtor = res;
          this.saving.set(false);
          this.auth.atualizarIdentidadeSessao(res.identidadeVisual || this.theme.activeIdentity(), res.nomeEmpresa);
          this.toast.success("Perfil do Produtor atualizado!");
        },
        error: () => {
          this.saving.set(false);
          this.toast.error("Erro ao salvar perfil.");
        }
      });
    }
  }
  preencherFormulario(nome, desc, contato, local) {
    this.nome = nome;
    this.descricao = desc;
    this.contatoEmail = contato?.email || "";
    this.telefone = contato?.telefone || "";
    this.redesSociais = contato?.redesSociais || "";
    this.site = contato?.site || "";
    this.cep = local?.cep || "";
    this.logradouro = local?.logradouro || "";
    this.numero = local?.numero || "";
    this.bairro = local?.bairro || "";
    this.cidade = local?.cidade || "";
    this.uf = local?.uf || "";
  }
  static \u0275fac = function PerfilProdutorPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PerfilProdutorPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PerfilProdutorPage, selectors: [["app-perfil-produtor-page"]], decls: 16, vars: 6, consts: [[1, "profile-hero"], [1, "container", "hero-flex"], [1, "identity-head"], ["alt", "Logo da Organiza\xE7\xE3o", 1, "profile-logo", 3, "src"], [1, "badge", "hero-tag"], [1, "font-display"], ["routerLink", "/identidade-visual", 1, "btn", "btn-accent"], [1, "container", "profile-body"], [1, "loader-bar"], [1, "surface-card", "form-card"], [1, "spinner"], [1, "surface-card", "info-box"], [1, "font-display", "events-heading"], [1, "empty-state"], [1, "cards-grid"], ["target", "_blank", 3, "href"], [3, "evento"], [1, "surface-card", "form-card", 3, "ngSubmit"], [1, "form-grid-2"], [1, "form-group"], ["type", "text", "name", "nome", "required", "", 3, "ngModelChange", "ngModel"], ["type", "email", "name", "contatoEmail", 3, "ngModelChange", "ngModel"], [1, "form-grid-3"], ["type", "text", "name", "telefone", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "redesSociais", 3, "ngModelChange", "ngModel"], ["type", "url", "name", "site", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "cep", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "logradouro", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "numero", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "bairro", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "cidade", 3, "ngModelChange", "ngModel"], ["type", "text", "maxlength", "2", "name", "uf", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], ["name", "descricao", "rows", "3", 3, "ngModelChange", "ngModel"]], template: function PerfilProdutorPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275element(3, "img", 3);
      \u0275\u0275elementStart(4, "div")(5, "span", 4);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "h1", 5);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "p");
      \u0275\u0275text(10);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(11, PerfilProdutorPage_Conditional_11_Template, 2, 0, "a", 6);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(12, "section", 7);
      \u0275\u0275template(13, PerfilProdutorPage_Conditional_13_Template, 3, 0, "div", 8)(14, PerfilProdutorPage_Conditional_14_Template, 18, 7)(15, PerfilProdutorPage_Conditional_15_Template, 55, 15, "form", 9);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(3);
      \u0275\u0275property("src", (ctx.produtor == null ? null : ctx.produtor.identidadeVisual == null ? null : ctx.produtor.identidadeVisual.logo) || (ctx.ong == null ? null : ctx.ong.identidadeVisual == null ? null : ctx.ong.identidadeVisual.logo) || "assets/camora-chameleon.svg", \u0275\u0275sanitizeUrl);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.modoPublico() ? "Vitrine do Produtor" : "Dados Cadastrais");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.nome || "Perfil da Organiza\xE7\xE3o");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.cidade ? ctx.cidade + (ctx.uf ? " / " + ctx.uf : "") : "Camora Plataforma de Eventos");
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.modoPublico() ? 11 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.loading() ? 13 : ctx.modoPublico() && ctx.produtor ? 14 : 15);
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, NgModel, NgForm, RouterLink, EventoCardComponent], styles: ["\n\n.profile-hero[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  padding: 40px 0;\n  border-bottom: 4px solid var(--camora-accent);\n}\n.profile-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.6rem;\n  margin: 6px 0 4px;\n}\n.profile-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  opacity: 0.88;\n}\n.hero-flex[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.identity-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n}\n.profile-logo[_ngcontent-%COMP%] {\n  width: 78px;\n  height: 78px;\n  border-radius: 18px;\n  object-fit: cover;\n  background: rgba(255, 255, 255, 0.2);\n  padding: 4px;\n}\n.hero-tag[_ngcontent-%COMP%] {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.profile-body[_ngcontent-%COMP%] {\n  margin-top: 28px;\n}\n.form-card[_ngcontent-%COMP%], \n.info-box[_ngcontent-%COMP%] {\n  padding: 26px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.form-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.info-box[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.9rem;\n  color: var(--camora-primary);\n}\n.events-heading[_ngcontent-%COMP%] {\n  font-size: 2.1rem;\n  color: var(--camora-primary);\n  margin: 32px 0 18px;\n}\n.cards-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));\n  gap: 22px;\n}\n/*# sourceMappingURL=perfil-produtor.page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PerfilProdutorPage, [{
    type: Component,
    args: [{ selector: "app-perfil-produtor-page", standalone: true, imports: [CommonModule, FormsModule, RouterLink, EventoCardComponent], template: `<section class="profile-hero">\r
  <div class="container hero-flex">\r
    <div class="identity-head">\r
      <img\r
        [src]="(produtor?.identidadeVisual?.logo || ong?.identidadeVisual?.logo) || 'assets/camora-chameleon.svg'"\r
        alt="Logo da Organiza\xE7\xE3o"\r
        class="profile-logo"\r
      />\r
      <div>\r
        <span class="badge hero-tag">{{ modoPublico() ? 'Vitrine do Produtor' : 'Dados Cadastrais' }}</span>\r
        <h1 class="font-display">{{ nome || 'Perfil da Organiza\xE7\xE3o' }}</h1>\r
        <p>{{ cidade ? (cidade + (uf ? ' / ' + uf : '')) : 'Camora Plataforma de Eventos' }}</p>\r
      </div>\r
    </div>\r
\r
    @if (!modoPublico()) {\r
      <a routerLink="/identidade-visual" class="btn btn-accent">Personalizar White-Label</a>\r
    }\r
  </div>\r
</section>\r
\r
<section class="container profile-body">\r
  @if (loading()) {\r
    <div class="loader-bar"><span class="spinner"></span> Carregando perfil...</div>\r
  } @else if (modoPublico() && produtor) {\r
    <div class="surface-card info-box">\r
      <h2 class="font-display">Informa\xE7\xF5es e Contato</h2>\r
      <p><strong>CNPJ:</strong> {{ produtor.cnpj }}</p>\r
      <p><strong>E-mail:</strong> {{ produtor.dadosContato?.email || produtor.email }}</p>\r
      @if (produtor.dadosContato?.telefone) {\r
        <p><strong>Telefone:</strong> {{ produtor.dadosContato?.telefone }}</p>\r
      }\r
      @if (produtor.dadosContato?.redesSociais) {\r
        <p><strong>Redes Sociais:</strong> {{ produtor.dadosContato?.redesSociais }}</p>\r
      }\r
      @if (produtor.dadosContato?.site) {\r
        <p><strong>Site:</strong> <a [href]="produtor.dadosContato?.site" target="_blank">{{ produtor.dadosContato?.site }}</a></p>\r
      }\r
    </div>\r
\r
    <h2 class="font-display events-heading">Eventos Publicados por {{ produtor.nomeEmpresa }}</h2>\r
    @if (eventosPublicos().length === 0) {\r
      <div class="empty-state">\r
        <h3>Nenhum evento publicado no momento</h3>\r
      </div>\r
    } @else {\r
      <div class="cards-grid">\r
        @for (ev of eventosPublicos(); track ev.id) {\r
          <app-evento-card [evento]="ev"></app-evento-card>\r
        }\r
      </div>\r
    }\r
  } @else {\r
    <form class="surface-card form-card" (ngSubmit)="salvar()">\r
      <h2 class="font-display">Atualizar Informa\xE7\xF5es da Organiza\xE7\xE3o</h2>\r
\r
      <div class="form-grid-2">\r
        <div class="form-group">\r
          <label>{{ auth.userRole() === 'ROLE_ONG' ? 'Nome da ONG' : 'Nome da Empresa / Produtora' }}</label>\r
          <input type="text" [(ngModel)]="nome" name="nome" required />\r
        </div>\r
        <div class="form-group">\r
          <label>E-mail de Contato P\xFAblico</label>\r
          <input type="email" [(ngModel)]="contatoEmail" name="contatoEmail" />\r
        </div>\r
      </div>\r
\r
      @if (auth.userRole() === 'ROLE_ONG') {\r
        <div class="form-group">\r
          <label>Descri\xE7\xE3o Institucional</label>\r
          <textarea [(ngModel)]="descricao" name="descricao" rows="3"></textarea>\r
        </div>\r
      }\r
\r
      <div class="form-grid-3">\r
        <div class="form-group">\r
          <label>Telefone</label>\r
          <input type="text" [(ngModel)]="telefone" name="telefone" />\r
        </div>\r
        <div class="form-group">\r
          <label>Redes Sociais</label>\r
          <input type="text" [(ngModel)]="redesSociais" name="redesSociais" />\r
        </div>\r
        <div class="form-group">\r
          <label>Site Oficial</label>\r
          <input type="url" [(ngModel)]="site" name="site" />\r
        </div>\r
      </div>\r
\r
      <div class="form-grid-3">\r
        <div class="form-group">\r
          <label>CEP</label>\r
          <input type="text" [(ngModel)]="cep" name="cep" />\r
        </div>\r
        <div class="form-group">\r
          <label>Logradouro</label>\r
          <input type="text" [(ngModel)]="logradouro" name="logradouro" />\r
        </div>\r
        <div class="form-group">\r
          <label>N\xFAmero</label>\r
          <input type="text" [(ngModel)]="numero" name="numero" />\r
        </div>\r
      </div>\r
\r
      <div class="form-grid-3">\r
        <div class="form-group">\r
          <label>Bairro</label>\r
          <input type="text" [(ngModel)]="bairro" name="bairro" />\r
        </div>\r
        <div class="form-group">\r
          <label>Cidade</label>\r
          <input type="text" [(ngModel)]="cidade" name="cidade" />\r
        </div>\r
        <div class="form-group">\r
          <label>UF</label>\r
          <input type="text" maxlength="2" [(ngModel)]="uf" name="uf" />\r
        </div>\r
      </div>\r
\r
      <div>\r
        <button type="submit" class="btn btn-primary" [disabled]="saving()">\r
          {{ saving() ? 'Salvando...' : 'Salvar Perfil' }}\r
        </button>\r
      </div>\r
    </form>\r
  }\r
</section>\r
`, styles: ["/* src/app/pages/perfil-produtor/perfil-produtor.page.scss */\n.profile-hero {\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  padding: 40px 0;\n  border-bottom: 4px solid var(--camora-accent);\n}\n.profile-hero h1 {\n  font-size: 2.6rem;\n  margin: 6px 0 4px;\n}\n.profile-hero p {\n  margin: 0;\n  opacity: 0.88;\n}\n.hero-flex {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.identity-head {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n}\n.profile-logo {\n  width: 78px;\n  height: 78px;\n  border-radius: 18px;\n  object-fit: cover;\n  background: rgba(255, 255, 255, 0.2);\n  padding: 4px;\n}\n.hero-tag {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.profile-body {\n  margin-top: 28px;\n}\n.form-card,\n.info-box {\n  padding: 26px;\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.form-card h2,\n.info-box h2 {\n  font-size: 1.9rem;\n  color: var(--camora-primary);\n}\n.events-heading {\n  font-size: 2.1rem;\n  color: var(--camora-primary);\n  margin: 32px 0 18px;\n}\n.cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));\n  gap: 22px;\n}\n/*# sourceMappingURL=perfil-produtor.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PerfilProdutorPage, { className: "PerfilProdutorPage", filePath: "src/app/pages/perfil-produtor/perfil-produtor.page.ts", lineNumber: 21 });
})();
export {
  PerfilProdutorPage
};
//# sourceMappingURL=chunk-6FJSOBKL.js.map
