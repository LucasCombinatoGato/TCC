import {
  ProdutorService
} from "./chunk-OPKKZ7GE.js";
import {
  TematicaService
} from "./chunk-KFLX75LR.js";
import {
  AuthService,
  ToastService
} from "./chunk-S7UCJKTX.js";
import {
  OngService
} from "./chunk-CYA4GOUV.js";
import {
  CheckboxControlValueAccessor,
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  MinValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  NumberValueAccessor,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-WXOF6UBS.js";
import {
  EventoService
} from "./chunk-CO56TYZG.js";
import {
  CommonModule,
  Component,
  DatePipe,
  EventEmitter,
  Input,
  Output,
  RouterLink,
  ThemeService,
  __spreadProps,
  __spreadValues,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassMap,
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
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-OECZ42HB.js";

// src/app/components/modal-evento/modal-evento.component.ts
var _forTrack0 = ($index, $item) => $item.id;
function ModalEventoComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 12);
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
function ModalEventoComponent_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "label");
    \u0275\u0275text(2, "Valor do estacionamento (R$)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 60);
    \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Conditional_79_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.valorEstacionamento, $event) || (ctx_r2.valorEstacionamento = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.valorEstacionamento);
  }
}
function ModalEventoComponent_Conditional_87_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 38);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("src", ctx_r2.logoCriador, \u0275\u0275sanitizeUrl);
  }
}
function ModalEventoComponent_Conditional_88_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, "Sem logo");
    \u0275\u0275elementEnd();
  }
}
function ModalEventoComponent_Conditional_98_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 61);
    \u0275\u0275listener("click", function ModalEventoComponent_Conditional_98_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removerLogo());
    });
    \u0275\u0275text(1, " Remover logo ");
    \u0275\u0275elementEnd();
  }
}
function ModalEventoComponent_For_144_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56)(1, "div", 14)(2, "div", 9)(3, "label");
    \u0275\u0275text(4, "Data");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 62);
    \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_For_144_Template_input_ngModelChange_5_listener($event) {
      const dia_r6 = \u0275\u0275restoreView(_r5).$implicit;
      \u0275\u0275twoWayBindingSet(dia_r6.data, $event) || (dia_r6.data = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 9)(7, "label");
    \u0275\u0275text(8, "Hora In\xEDcio");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 63);
    \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_For_144_Template_input_ngModelChange_9_listener($event) {
      const dia_r6 = \u0275\u0275restoreView(_r5).$implicit;
      \u0275\u0275twoWayBindingSet(dia_r6.horaInicio, $event) || (dia_r6.horaInicio = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 9)(11, "label");
    \u0275\u0275text(12, "Hora T\xE9rmino");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 63);
    \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_For_144_Template_input_ngModelChange_13_listener($event) {
      const dia_r6 = \u0275\u0275restoreView(_r5).$implicit;
      \u0275\u0275twoWayBindingSet(dia_r6.horaFinal, $event) || (dia_r6.horaFinal = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "button", 61);
    \u0275\u0275listener("click", function ModalEventoComponent_For_144_Template_button_click_14_listener() {
      const $index_r7 = \u0275\u0275restoreView(_r5).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removerDia($index_r7));
    });
    \u0275\u0275text(15, "Remover dia");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const dia_r6 = ctx.$implicit;
    const $index_r7 = ctx.$index;
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", dia_r6.data);
    \u0275\u0275property("name", "diaData" + $index_r7);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", dia_r6.horaInicio);
    \u0275\u0275property("name", "diaIni" + $index_r7);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", dia_r6.horaFinal);
    \u0275\u0275property("name", "diaFim" + $index_r7);
  }
}
function ModalEventoComponent_For_152_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 56)(1, "div", 14)(2, "div", 9)(3, "label");
    \u0275\u0275text(4, "Nome da Modalidade *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "input", 64);
    \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_For_152_Template_input_ngModelChange_5_listener($event) {
      const ing_r9 = \u0275\u0275restoreView(_r8).$implicit;
      \u0275\u0275twoWayBindingSet(ing_r9.nome, $event) || (ing_r9.nome = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "div", 9)(7, "label");
    \u0275\u0275text(8, "Valor (R$ \u2014 0 para gratuito)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 65);
    \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_For_152_Template_input_ngModelChange_9_listener($event) {
      const ing_r9 = \u0275\u0275restoreView(_r8).$implicit;
      \u0275\u0275twoWayBindingSet(ing_r9.valor, $event) || (ing_r9.valor = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 9)(11, "label");
    \u0275\u0275text(12, "Quantidade Dispon\xEDvel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 66);
    \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_For_152_Template_input_ngModelChange_13_listener($event) {
      const ing_r9 = \u0275\u0275restoreView(_r8).$implicit;
      \u0275\u0275twoWayBindingSet(ing_r9.quantidadeDisponivel, $event) || (ing_r9.quantidadeDisponivel = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 8)(15, "div", 9)(16, "label");
    \u0275\u0275text(17, "Benef\xEDcios / Requisitos");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 67);
    \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_For_152_Template_input_ngModelChange_18_listener($event) {
      const ing_r9 = \u0275\u0275restoreView(_r8).$implicit;
      \u0275\u0275twoWayBindingSet(ing_r9.beneficios, $event) || (ing_r9.beneficios = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 9)(20, "label");
    \u0275\u0275text(21, "Link Externo de Compra ou Inscri\xE7\xE3o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 68);
    \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_For_152_Template_input_ngModelChange_22_listener($event) {
      const ing_r9 = \u0275\u0275restoreView(_r8).$implicit;
      \u0275\u0275twoWayBindingSet(ing_r9.linkCompra, $event) || (ing_r9.linkCompra = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "button", 61);
    \u0275\u0275listener("click", function ModalEventoComponent_For_152_Template_button_click_23_listener() {
      const $index_r10 = \u0275\u0275restoreView(_r8).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.removerIngresso($index_r10));
    });
    \u0275\u0275text(24, "Remover modalidade");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ing_r9 = ctx.$implicit;
    const $index_r10 = ctx.$index;
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ing_r9.nome);
    \u0275\u0275property("name", "ingNome" + $index_r10);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ing_r9.valor);
    \u0275\u0275property("name", "ingValor" + $index_r10);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ing_r9.quantidadeDisponivel);
    \u0275\u0275property("name", "ingQtd" + $index_r10);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", ing_r9.beneficios);
    \u0275\u0275property("name", "ingBen" + $index_r10);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ing_r9.linkCompra);
    \u0275\u0275property("name", "ingLink" + $index_r10);
  }
}
var ModalEventoComponent = class _ModalEventoComponent {
  eventoService = inject(EventoService);
  toast = inject(ToastService);
  auth = inject(AuthService);
  eventoEditar = null;
  tematicas = [];
  ambitoInicial = "EVENTO";
  fechar = new EventEmitter();
  salvo = new EventEmitter();
  saving = signal(false);
  nome = "";
  descricao = "";
  dataInicio = "";
  dataFim = "";
  classificacaoIndicativa = "Livre";
  estacionamento = false;
  valorEstacionamento = 0;
  imagemCapaUrl = "";
  logoCriador = "";
  tipoAmbito = "EVENTO";
  status = "PUBLICADO";
  tematicaId = 1;
  cep = "";
  tipoLogradouro = "Rua";
  logradouro = "";
  bairro = "";
  cidade = "";
  uf = "SP";
  numero = "";
  complemento = "";
  informacoesDias = [];
  tiposIngresso = [];
  ngOnInit() {
    if (this.tematicas.length > 0) {
      this.tematicaId = this.tematicas[0].id;
    }
    if (this.eventoEditar) {
      const e = this.eventoEditar;
      this.nome = e.nome;
      this.descricao = e.descricao || "";
      this.dataInicio = this.toInputDateTime(e.dataInicio);
      this.dataFim = this.toInputDateTime(e.dataFim);
      this.classificacaoIndicativa = e.classificacaoIndicativa || "Livre";
      this.estacionamento = e.estacionamento;
      this.valorEstacionamento = Number(e.valorEstacionamento || 0);
      this.imagemCapaUrl = e.imagemCapaUrl || "";
      this.logoCriador = e.logoCriador || "";
      this.tipoAmbito = e.tipoAmbito;
      this.status = e.status;
      this.tematicaId = e.tematica?.id ?? this.tematicaId;
      if (e.local) {
        this.cep = e.local.cep || "";
        this.tipoLogradouro = e.local.tipoLogradouro || "Rua";
        this.logradouro = e.local.logradouro || "";
        this.bairro = e.local.bairro || "";
        this.cidade = e.local.cidade || "";
        this.uf = e.local.uf || "SP";
        this.numero = e.local.numero || "";
        this.complemento = e.local.complemento || "";
      }
      this.informacoesDias = (e.informacoesDias || []).map((d) => __spreadValues({}, d));
      this.tiposIngresso = (e.tiposIngresso || []).map((t) => __spreadValues({}, t));
    } else {
      this.tipoAmbito = this.auth.userRole() === "ROLE_ONG" ? "ACAO_SOCIAL" : this.ambitoInicial;
      const amanha = new Date(Date.now() + 864e5);
      const isoBase = amanha.toISOString().slice(0, 10);
      this.dataInicio = `${isoBase}T14:00`;
      this.dataFim = `${isoBase}T20:00`;
      this.adicionarIngresso();
    }
  }
  adicionarDia() {
    this.informacoesDias.push({
      data: this.dataInicio ? this.dataInicio.slice(0, 10) : (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
      horaInicio: "14:00",
      horaIntervalo: "",
      horaFinal: "20:00"
    });
  }
  removerDia(idx) {
    this.informacoesDias.splice(idx, 1);
  }
  adicionarIngresso() {
    this.tiposIngresso.push({
      nome: this.tipoAmbito === "ACAO_SOCIAL" ? "Participa\xE7\xE3o / Volunt\xE1rio" : "Entrada Geral",
      descricao: "",
      valor: 0,
      quantidadeDisponivel: 100,
      beneficios: "",
      linkCompra: ""
    });
  }
  removerIngresso(idx) {
    this.tiposIngresso.splice(idx, 1);
  }
  onLogoUpload(event) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file)
      return;
    if (!file.type.startsWith("image/")) {
      this.toast.error("Selecione um arquivo de imagem v\xE1lido para a logo.");
      input.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      this.logoCriador = String(reader.result || "");
      input.value = "";
    };
    reader.readAsDataURL(file);
  }
  removerLogo() {
    this.logoCriador = "";
  }
  submit() {
    if (!this.nome.trim() || !this.dataInicio || !this.dataFim || !this.tematicaId) {
      this.toast.error("Preencha nome, tem\xE1tica, data de in\xEDcio e data de t\xE9rmino.");
      return;
    }
    const payload = {
      nome: this.nome.trim(),
      descricao: this.descricao.trim(),
      dataInicio: this.ensureSeconds(this.dataInicio),
      dataFim: this.ensureSeconds(this.dataFim),
      classificacaoIndicativa: this.classificacaoIndicativa,
      estacionamento: this.estacionamento,
      valorEstacionamento: this.estacionamento ? Number(this.valorEstacionamento || 0) : 0,
      imagemCapaUrl: this.imagemCapaUrl.trim() || null,
      logoCriador: this.logoCriador.trim() || null,
      tipoAmbito: this.tipoAmbito,
      status: this.status,
      tematicaId: Number(this.tematicaId),
      local: {
        cep: this.cep.trim(),
        tipoLogradouro: this.tipoLogradouro.trim(),
        logradouro: this.logradouro.trim(),
        bairro: this.bairro.trim(),
        cidade: this.cidade.trim(),
        uf: this.uf.trim().toUpperCase(),
        numero: this.numero.trim(),
        complemento: this.complemento.trim()
      },
      informacoesDias: this.informacoesDias.filter((d) => d.data && d.horaInicio && d.horaFinal).map((d) => __spreadProps(__spreadValues({}, d), {
        horaInicio: this.ensureTimeSeconds(d.horaInicio),
        horaIntervalo: d.horaIntervalo ? this.ensureTimeSeconds(d.horaIntervalo) : null,
        horaFinal: this.ensureTimeSeconds(d.horaFinal)
      })),
      tiposIngresso: this.tiposIngresso.filter((t) => t.nome.trim()).map((t) => __spreadProps(__spreadValues({}, t), {
        nome: t.nome.trim(),
        valor: Number(t.valor || 0)
      }))
    };
    this.saving.set(true);
    const req$ = this.eventoEditar ? this.eventoService.atualizar(this.eventoEditar.id, payload) : this.eventoService.criar(payload);
    req$.subscribe({
      next: (res) => {
        this.saving.set(false);
        this.toast.success(this.eventoEditar ? "Projeto atualizado com sucesso!" : "Projeto criado com sucesso!");
        this.salvo.emit(res);
      },
      error: (err) => {
        this.saving.set(false);
        this.toast.error(err?.error?.mensagem || "N\xE3o foi poss\xEDvel salvar o evento.");
      }
    });
  }
  toInputDateTime(iso) {
    return iso ? iso.slice(0, 16) : "";
  }
  ensureSeconds(dt) {
    return dt.length === 16 ? `${dt}:00` : dt;
  }
  ensureTimeSeconds(time) {
    return time.length === 5 ? `${time}:00` : time;
  }
  static \u0275fac = function ModalEventoComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModalEventoComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModalEventoComponent, selectors: [["app-modal-evento"]], inputs: { eventoEditar: "eventoEditar", tematicas: "tematicas", ambitoInicial: "ambitoInicial" }, outputs: { fechar: "fechar", salvo: "salvo" }, decls: 158, vars: 26, consts: [[1, "modal-backdrop", 3, "click"], [1, "modal-panel", 3, "click"], [1, "modal-header"], [1, "badge", "modal-tag"], [1, "font-display"], ["type", "button", 1, "close-btn", 3, "click"], [1, "modal-body", 3, "ngSubmit"], [1, "form-section"], [1, "form-grid-2"], [1, "form-group"], ["type", "text", "name", "nome", "required", "", "placeholder", "Ex.: Festival Camale\xE3o de Arte", 3, "ngModelChange", "ngModel"], ["name", "tematicaId", "required", "", 3, "ngModelChange", "ngModel"], [3, "ngValue"], ["name", "descricao", "rows", "3", "placeholder", "Conte os destaques, atra\xE7\xF5es, objetivos e orienta\xE7\xF5es ao p\xFAblico...", 3, "ngModelChange", "ngModel"], [1, "form-grid-3"], ["name", "tipoAmbito", 3, "ngModelChange", "ngModel"], ["value", "EVENTO"], ["value", "ACAO_SOCIAL"], ["name", "status", 3, "ngModelChange", "ngModel"], ["value", "PUBLICADO"], ["value", "RASCUNHO"], ["name", "classificacaoIndicativa", 3, "ngModelChange", "ngModel"], ["value", "Livre"], ["value", "10 anos"], ["value", "12 anos"], ["value", "14 anos"], ["value", "16 anos"], ["value", "18 anos"], ["type", "datetime-local", "name", "dataInicio", "required", "", 3, "ngModelChange", "ngModel"], ["type", "datetime-local", "name", "dataFim", "required", "", 3, "ngModelChange", "ngModel"], ["type", "url", "name", "imagemCapaUrl", "placeholder", "https://...", 3, "ngModelChange", "ngModel"], [1, "parking-row"], [1, "checkbox-label"], ["type", "checkbox", "name", "estacionamento", 3, "ngModelChange", "ngModel"], [1, "form-group", "parking-price"], [1, "section-hint"], [1, "creator-logo-area"], [1, "creator-logo-preview"], ["alt", "Pr\xE9via da logo do criador", 3, "src"], [1, "creator-logo-controls"], ["for", "logoCriadorUrl"], ["id", "logoCriadorUrl", "type", "text", "name", "logoCriador", "placeholder", "https://exemplo.com/sua-logo.png", 3, "ngModelChange", "ngModel"], [1, "creator-logo-actions"], [1, "btn", "btn-outline", "btn-sm", "upload-label"], ["type", "file", "accept", "image/*", "hidden", "", 3, "change"], ["type", "button", 1, "btn", "btn-danger", "btn-sm"], ["type", "text", "name", "cep", "placeholder", "01310-100", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "tipoLogradouro", "placeholder", "Rua / Avenida / Pra\xE7a", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "logradouro", "placeholder", "Ex.: Paulista", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "numero", "placeholder", "1578", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "complemento", "placeholder", "Audit\xF3rio / Parque", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "bairro", "placeholder", "Bela Vista", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "cidade", "placeholder", "S\xE3o Paulo", 3, "ngModelChange", "ngModel"], ["type", "text", "maxlength", "2", "name", "uf", "placeholder", "SP", 3, "ngModelChange", "ngModel"], [1, "section-head"], ["type", "button", 1, "btn", "btn-outline", "btn-sm", 3, "click"], [1, "sub-item"], [1, "modal-footer"], ["type", "button", 1, "btn", "btn-outline", 3, "click"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], ["type", "number", "min", "0", "step", "0.01", "name", "valorEstacionamento", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn", "btn-danger", "btn-sm", 3, "click"], ["type", "date", 3, "ngModelChange", "ngModel", "name"], ["type", "time", 3, "ngModelChange", "ngModel", "name"], ["type", "text", "placeholder", "Pista / VIP / Volunt\xE1rio", 3, "ngModelChange", "ngModel", "name"], ["type", "number", "min", "0", "step", "0.01", 3, "ngModelChange", "ngModel", "name"], ["type", "number", "min", "0", 3, "ngModelChange", "ngModel", "name"], ["type", "text", "placeholder", "Ex.: Certificado, acesso backstage...", 3, "ngModelChange", "ngModel", "name"], ["type", "url", "placeholder", "https://sympla.com.br/...", 3, "ngModelChange", "ngModel", "name"]], template: function ModalEventoComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275listener("click", function ModalEventoComponent_Template_div_click_0_listener() {
        return ctx.fechar.emit();
      });
      \u0275\u0275elementStart(1, "div", 1);
      \u0275\u0275listener("click", function ModalEventoComponent_Template_div_click_1_listener($event) {
        return $event.stopPropagation();
      });
      \u0275\u0275elementStart(2, "div", 2)(3, "div")(4, "span", 3);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "h2", 4);
      \u0275\u0275text(7);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "button", 5);
      \u0275\u0275listener("click", function ModalEventoComponent_Template_button_click_8_listener() {
        return ctx.fechar.emit();
      });
      \u0275\u0275text(9, "\xD7");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "form", 6);
      \u0275\u0275listener("ngSubmit", function ModalEventoComponent_Template_form_ngSubmit_10_listener() {
        return ctx.submit();
      });
      \u0275\u0275elementStart(11, "section", 7)(12, "h3");
      \u0275\u0275text(13, "Informa\xE7\xF5es Principais");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "div", 8)(15, "div", 9)(16, "label");
      \u0275\u0275text(17, "Nome do Evento / A\xE7\xE3o *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "input", 10);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_18_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.nome, $event) || (ctx.nome = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "div", 9)(20, "label");
      \u0275\u0275text(21, "Tem\xE1tica *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "select", 11);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_select_ngModelChange_22_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.tematicaId, $event) || (ctx.tematicaId = $event);
        return $event;
      });
      \u0275\u0275repeaterCreate(23, ModalEventoComponent_For_24_Template, 2, 2, "option", 12, _forTrack0);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(25, "div", 9)(26, "label");
      \u0275\u0275text(27, "Descri\xE7\xE3o completa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "textarea", 13);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_textarea_ngModelChange_28_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.descricao, $event) || (ctx.descricao = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "div", 14)(30, "div", 9)(31, "label");
      \u0275\u0275text(32, "\xC2mbito");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(33, "select", 15);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_select_ngModelChange_33_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.tipoAmbito, $event) || (ctx.tipoAmbito = $event);
        return $event;
      });
      \u0275\u0275elementStart(34, "option", 16);
      \u0275\u0275text(35, "Evento Cultural / Comercial");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "option", 17);
      \u0275\u0275text(37, "A\xE7\xE3o Social / Comunit\xE1ria");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(38, "div", 9)(39, "label");
      \u0275\u0275text(40, "Status de Publica\xE7\xE3o");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "select", 18);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_select_ngModelChange_41_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.status, $event) || (ctx.status = $event);
        return $event;
      });
      \u0275\u0275elementStart(42, "option", 19);
      \u0275\u0275text(43, "Publicado (vis\xEDvel na vitrine)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "option", 20);
      \u0275\u0275text(45, "Rascunho (privado)");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(46, "div", 9)(47, "label");
      \u0275\u0275text(48, "Classifica\xE7\xE3o Indicativa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "select", 21);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_select_ngModelChange_49_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.classificacaoIndicativa, $event) || (ctx.classificacaoIndicativa = $event);
        return $event;
      });
      \u0275\u0275elementStart(50, "option", 22);
      \u0275\u0275text(51, "Livre");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "option", 23);
      \u0275\u0275text(53, "10 anos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "option", 24);
      \u0275\u0275text(55, "12 anos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(56, "option", 25);
      \u0275\u0275text(57, "14 anos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "option", 26);
      \u0275\u0275text(59, "16 anos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "option", 27);
      \u0275\u0275text(61, "18 anos");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(62, "div", 14)(63, "div", 9)(64, "label");
      \u0275\u0275text(65, "Data e Hora de In\xEDcio *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(66, "input", 28);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_66_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.dataInicio, $event) || (ctx.dataInicio = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(67, "div", 9)(68, "label");
      \u0275\u0275text(69, "Data e Hora de T\xE9rmino *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(70, "input", 29);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_70_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.dataFim, $event) || (ctx.dataFim = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(71, "div", 9)(72, "label");
      \u0275\u0275text(73, "URL da Imagem de Capa (opcional)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "input", 30);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_74_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.imagemCapaUrl, $event) || (ctx.imagemCapaUrl = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(75, "div", 31)(76, "label", 32)(77, "input", 33);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_77_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.estacionamento, $event) || (ctx.estacionamento = $event);
        return $event;
      });
      \u0275\u0275elementEnd();
      \u0275\u0275text(78, " Possui estacionamento no local ");
      \u0275\u0275elementEnd();
      \u0275\u0275template(79, ModalEventoComponent_Conditional_79_Template, 4, 1, "div", 34);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(80, "section", 7)(81, "h3");
      \u0275\u0275text(82, "Logo do Criador (opcional)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(83, "p", 35);
      \u0275\u0275text(84, " Adicione a logo da sua marca, produtora ou ONG para exibi\xE7\xE3o neste evento, sem alterar a logo principal da Camora. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(85, "div", 36)(86, "div", 37);
      \u0275\u0275template(87, ModalEventoComponent_Conditional_87_Template, 1, 1, "img", 38)(88, ModalEventoComponent_Conditional_88_Template, 2, 0, "span");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(89, "div", 39)(90, "div", 9)(91, "label", 40);
      \u0275\u0275text(92, "URL da Logo ou envio de imagem");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(93, "input", 41);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_93_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.logoCriador, $event) || (ctx.logoCriador = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(94, "div", 42)(95, "label", 43);
      \u0275\u0275text(96, " Enviar imagem ");
      \u0275\u0275elementStart(97, "input", 44);
      \u0275\u0275listener("change", function ModalEventoComponent_Template_input_change_97_listener($event) {
        return ctx.onLogoUpload($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(98, ModalEventoComponent_Conditional_98_Template, 2, 0, "button", 45);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(99, "section", 7)(100, "h3");
      \u0275\u0275text(101, "Localiza\xE7\xE3o do Evento");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(102, "div", 14)(103, "div", 9)(104, "label");
      \u0275\u0275text(105, "CEP");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(106, "input", 46);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_106_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.cep, $event) || (ctx.cep = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(107, "div", 9)(108, "label");
      \u0275\u0275text(109, "Tipo de Logradouro");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(110, "input", 47);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_110_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.tipoLogradouro, $event) || (ctx.tipoLogradouro = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(111, "div", 9)(112, "label");
      \u0275\u0275text(113, "Logradouro");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(114, "input", 48);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_114_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.logradouro, $event) || (ctx.logradouro = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(115, "div", 14)(116, "div", 9)(117, "label");
      \u0275\u0275text(118, "N\xFAmero");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(119, "input", 49);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_119_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.numero, $event) || (ctx.numero = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(120, "div", 9)(121, "label");
      \u0275\u0275text(122, "Complemento");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(123, "input", 50);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_123_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.complemento, $event) || (ctx.complemento = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(124, "div", 9)(125, "label");
      \u0275\u0275text(126, "Bairro");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(127, "input", 51);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_127_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.bairro, $event) || (ctx.bairro = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(128, "div", 8)(129, "div", 9)(130, "label");
      \u0275\u0275text(131, "Cidade");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(132, "input", 52);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_132_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.cidade, $event) || (ctx.cidade = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(133, "div", 9)(134, "label");
      \u0275\u0275text(135, "UF");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(136, "input", 53);
      \u0275\u0275twoWayListener("ngModelChange", function ModalEventoComponent_Template_input_ngModelChange_136_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.uf, $event) || (ctx.uf = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(137, "section", 7)(138, "div", 54)(139, "h3");
      \u0275\u0275text(140, "Programa\xE7\xE3o por Dia");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(141, "button", 55);
      \u0275\u0275listener("click", function ModalEventoComponent_Template_button_click_141_listener() {
        return ctx.adicionarDia();
      });
      \u0275\u0275text(142, "+ Adicionar Dia");
      \u0275\u0275elementEnd()();
      \u0275\u0275repeaterCreate(143, ModalEventoComponent_For_144_Template, 16, 6, "div", 56, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(145, "section", 7)(146, "div", 54)(147, "h3");
      \u0275\u0275text(148, "Ingressos / Cotas de Apoio (Links Externos)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(149, "button", 55);
      \u0275\u0275listener("click", function ModalEventoComponent_Template_button_click_149_listener() {
        return ctx.adicionarIngresso();
      });
      \u0275\u0275text(150, "+ Adicionar Ingresso/Cota");
      \u0275\u0275elementEnd()();
      \u0275\u0275repeaterCreate(151, ModalEventoComponent_For_152_Template, 25, 10, "div", 56, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(153, "div", 57)(154, "button", 58);
      \u0275\u0275listener("click", function ModalEventoComponent_Template_button_click_154_listener() {
        return ctx.fechar.emit();
      });
      \u0275\u0275text(155, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(156, "button", 59);
      \u0275\u0275text(157);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.eventoEditar ? "Edi\xE7\xE3o de Projeto" : "Novo Projeto");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.eventoEditar ? "Editar Evento / A\xE7\xE3o Social" : "Cadastrar Evento ou A\xE7\xE3o Social", " ");
      \u0275\u0275advance(11);
      \u0275\u0275twoWayProperty("ngModel", ctx.nome);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.tematicaId);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.tematicas);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.descricao);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.tipoAmbito);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.status);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.classificacaoIndicativa);
      \u0275\u0275advance(17);
      \u0275\u0275twoWayProperty("ngModel", ctx.dataInicio);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.dataFim);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.imagemCapaUrl);
      \u0275\u0275advance(3);
      \u0275\u0275twoWayProperty("ngModel", ctx.estacionamento);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.estacionamento ? 79 : -1);
      \u0275\u0275advance(8);
      \u0275\u0275conditional(ctx.logoCriador ? 87 : 88);
      \u0275\u0275advance(6);
      \u0275\u0275twoWayProperty("ngModel", ctx.logoCriador);
      \u0275\u0275advance(5);
      \u0275\u0275conditional(ctx.logoCriador ? 98 : -1);
      \u0275\u0275advance(8);
      \u0275\u0275twoWayProperty("ngModel", ctx.cep);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.tipoLogradouro);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.logradouro);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.numero);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.complemento);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.bairro);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.cidade);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.uf);
      \u0275\u0275advance(7);
      \u0275\u0275repeater(ctx.informacoesDias);
      \u0275\u0275advance(8);
      \u0275\u0275repeater(ctx.tiposIngresso);
      \u0275\u0275advance(5);
      \u0275\u0275property("disabled", ctx.saving());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.saving() ? "Salvando..." : ctx.eventoEditar ? "Salvar Altera\xE7\xF5es" : "Criar Projeto", " ");
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, NumberValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, MinValidator, NgModel, NgForm], styles: ["\n\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 22px 26px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  border-radius: var(--radius-lg) var(--radius-lg) 0 0;\n}\n.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  margin-top: 6px;\n}\n.modal-tag[_ngcontent-%COMP%] {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.18);\n  border: none;\n  color: #fff;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  font-size: 1.5rem;\n  line-height: 1;\n  cursor: pointer;\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 24px 26px;\n  display: flex;\n  flex-direction: column;\n  gap: 22px;\n}\n.form-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding-bottom: 18px;\n  border-bottom: 1px solid var(--border-color);\n}\n.form-section[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.35rem;\n  color: var(--camora-primary);\n}\n.section-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 10px;\n}\n.parking-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.checkbox-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 600;\n  font-size: 0.9rem;\n  cursor: pointer;\n}\n.checkbox-label[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n}\n.parking-price[_ngcontent-%COMP%] {\n  min-width: 220px;\n}\n.sub-item[_ngcontent-%COMP%] {\n  background: #FAF8FE;\n  border: 1px solid var(--border-color);\n  border-radius: var(--radius-sm);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.section-hint[_ngcontent-%COMP%] {\n  margin: -6px 0 2px;\n  font-size: 0.86rem;\n  color: var(--text-muted);\n}\n.creator-logo-area[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 14px;\n  background: #FAF8FE;\n  border: 1.5px dashed var(--border-color);\n  border-radius: var(--radius-sm);\n  flex-wrap: wrap;\n}\n.creator-logo-preview[_ngcontent-%COMP%] {\n  width: 84px;\n  height: 84px;\n  border-radius: 14px;\n  background: #fff;\n  border: 1px solid var(--border-color);\n  display: grid;\n  place-items: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.creator-logo-preview[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  padding: 6px;\n}\n.creator-logo-preview[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: var(--text-muted);\n  text-align: center;\n  padding: 4px;\n}\n.creator-logo-controls[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 240px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.creator-logo-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.upload-label[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n/*# sourceMappingURL=modal-evento.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModalEventoComponent, [{
    type: Component,
    args: [{ selector: "app-modal-evento", standalone: true, imports: [CommonModule, FormsModule], template: `<div class="modal-backdrop" (click)="fechar.emit()">\r
  <div class="modal-panel" (click)="$event.stopPropagation()">\r
    <div class="modal-header">\r
      <div>\r
        <span class="badge modal-tag">{{ eventoEditar ? 'Edi\xE7\xE3o de Projeto' : 'Novo Projeto' }}</span>\r
        <h2 class="font-display">\r
          {{ eventoEditar ? 'Editar Evento / A\xE7\xE3o Social' : 'Cadastrar Evento ou A\xE7\xE3o Social' }}\r
        </h2>\r
      </div>\r
      <button type="button" class="close-btn" (click)="fechar.emit()">&times;</button>\r
    </div>\r
\r
    <form class="modal-body" (ngSubmit)="submit()">\r
      <section class="form-section">\r
        <h3>Informa\xE7\xF5es Principais</h3>\r
        <div class="form-grid-2">\r
          <div class="form-group">\r
            <label>Nome do Evento / A\xE7\xE3o *</label>\r
            <input type="text" [(ngModel)]="nome" name="nome" required placeholder="Ex.: Festival Camale\xE3o de Arte" />\r
          </div>\r
\r
          <div class="form-group">\r
            <label>Tem\xE1tica *</label>\r
            <select [(ngModel)]="tematicaId" name="tematicaId" required>\r
              @for (t of tematicas; track t.id) {\r
                <option [ngValue]="t.id">{{ t.nome }}</option>\r
              }\r
            </select>\r
          </div>\r
        </div>\r
\r
        <div class="form-group">\r
          <label>Descri\xE7\xE3o completa</label>\r
          <textarea [(ngModel)]="descricao" name="descricao" rows="3" placeholder="Conte os destaques, atra\xE7\xF5es, objetivos e orienta\xE7\xF5es ao p\xFAblico..."></textarea>\r
        </div>\r
\r
        <div class="form-grid-3">\r
          <div class="form-group">\r
            <label>\xC2mbito</label>\r
            <select [(ngModel)]="tipoAmbito" name="tipoAmbito">\r
              <option value="EVENTO">Evento Cultural / Comercial</option>\r
              <option value="ACAO_SOCIAL">A\xE7\xE3o Social / Comunit\xE1ria</option>\r
            </select>\r
          </div>\r
\r
          <div class="form-group">\r
            <label>Status de Publica\xE7\xE3o</label>\r
            <select [(ngModel)]="status" name="status">\r
              <option value="PUBLICADO">Publicado (vis\xEDvel na vitrine)</option>\r
              <option value="RASCUNHO">Rascunho (privado)</option>\r
            </select>\r
          </div>\r
\r
          <div class="form-group">\r
            <label>Classifica\xE7\xE3o Indicativa</label>\r
            <select [(ngModel)]="classificacaoIndicativa" name="classificacaoIndicativa">\r
              <option value="Livre">Livre</option>\r
              <option value="10 anos">10 anos</option>\r
              <option value="12 anos">12 anos</option>\r
              <option value="14 anos">14 anos</option>\r
              <option value="16 anos">16 anos</option>\r
              <option value="18 anos">18 anos</option>\r
            </select>\r
          </div>\r
        </div>\r
\r
        <div class="form-grid-3">\r
          <div class="form-group">\r
            <label>Data e Hora de In\xEDcio *</label>\r
            <input type="datetime-local" [(ngModel)]="dataInicio" name="dataInicio" required />\r
          </div>\r
\r
          <div class="form-group">\r
            <label>Data e Hora de T\xE9rmino *</label>\r
            <input type="datetime-local" [(ngModel)]="dataFim" name="dataFim" required />\r
          </div>\r
\r
          <div class="form-group">\r
            <label>URL da Imagem de Capa (opcional)</label>\r
            <input type="url" [(ngModel)]="imagemCapaUrl" name="imagemCapaUrl" placeholder="https://..." />\r
          </div>\r
        </div>\r
\r
        <div class="parking-row">\r
          <label class="checkbox-label">\r
            <input type="checkbox" [(ngModel)]="estacionamento" name="estacionamento" />\r
            Possui estacionamento no local\r
          </label>\r
          @if (estacionamento) {\r
            <div class="form-group parking-price">\r
              <label>Valor do estacionamento (R$)</label>\r
              <input type="number" min="0" step="0.01" [(ngModel)]="valorEstacionamento" name="valorEstacionamento" />\r
            </div>\r
          }\r
        </div>\r
      </section>\r
\r
      <section class="form-section">\r
        <h3>Logo do Criador (opcional)</h3>\r
        <p class="section-hint">\r
          Adicione a logo da sua marca, produtora ou ONG para exibi\xE7\xE3o neste evento, sem alterar a logo principal da Camora.\r
        </p>\r
\r
        <div class="creator-logo-area">\r
          <div class="creator-logo-preview">\r
            @if (logoCriador) {\r
              <img [src]="logoCriador" alt="Pr\xE9via da logo do criador" />\r
            } @else {\r
              <span>Sem logo</span>\r
            }\r
          </div>\r
\r
          <div class="creator-logo-controls">\r
            <div class="form-group">\r
              <label for="logoCriadorUrl">URL da Logo ou envio de imagem</label>\r
              <input\r
                id="logoCriadorUrl"\r
                type="text"\r
                [(ngModel)]="logoCriador"\r
                name="logoCriador"\r
                placeholder="https://exemplo.com/sua-logo.png"\r
              />\r
            </div>\r
\r
            <div class="creator-logo-actions">\r
              <label class="btn btn-outline btn-sm upload-label">\r
                Enviar imagem\r
                <input type="file" accept="image/*" (change)="onLogoUpload($event)" hidden />\r
              </label>\r
              @if (logoCriador) {\r
                <button type="button" class="btn btn-danger btn-sm" (click)="removerLogo()">\r
                  Remover logo\r
                </button>\r
              }\r
            </div>\r
          </div>\r
        </div>\r
      </section>\r
\r
      <section class="form-section">\r
        <h3>Localiza\xE7\xE3o do Evento</h3>\r
        <div class="form-grid-3">\r
          <div class="form-group">\r
            <label>CEP</label>\r
            <input type="text" [(ngModel)]="cep" name="cep" placeholder="01310-100" />\r
          </div>\r
          <div class="form-group">\r
            <label>Tipo de Logradouro</label>\r
            <input type="text" [(ngModel)]="tipoLogradouro" name="tipoLogradouro" placeholder="Rua / Avenida / Pra\xE7a" />\r
          </div>\r
          <div class="form-group">\r
            <label>Logradouro</label>\r
            <input type="text" [(ngModel)]="logradouro" name="logradouro" placeholder="Ex.: Paulista" />\r
          </div>\r
        </div>\r
\r
        <div class="form-grid-3">\r
          <div class="form-group">\r
            <label>N\xFAmero</label>\r
            <input type="text" [(ngModel)]="numero" name="numero" placeholder="1578" />\r
          </div>\r
          <div class="form-group">\r
            <label>Complemento</label>\r
            <input type="text" [(ngModel)]="complemento" name="complemento" placeholder="Audit\xF3rio / Parque" />\r
          </div>\r
          <div class="form-group">\r
            <label>Bairro</label>\r
            <input type="text" [(ngModel)]="bairro" name="bairro" placeholder="Bela Vista" />\r
          </div>\r
        </div>\r
\r
        <div class="form-grid-2">\r
          <div class="form-group">\r
            <label>Cidade</label>\r
            <input type="text" [(ngModel)]="cidade" name="cidade" placeholder="S\xE3o Paulo" />\r
          </div>\r
          <div class="form-group">\r
            <label>UF</label>\r
            <input type="text" maxlength="2" [(ngModel)]="uf" name="uf" placeholder="SP" />\r
          </div>\r
        </div>\r
      </section>\r
\r
      <section class="form-section">\r
        <div class="section-head">\r
          <h3>Programa\xE7\xE3o por Dia</h3>\r
          <button type="button" class="btn btn-outline btn-sm" (click)="adicionarDia()">+ Adicionar Dia</button>\r
        </div>\r
\r
        @for (dia of informacoesDias; track $index) {\r
          <div class="sub-item">\r
            <div class="form-grid-3">\r
              <div class="form-group">\r
                <label>Data</label>\r
                <input type="date" [(ngModel)]="dia.data" [name]="'diaData' + $index" />\r
              </div>\r
              <div class="form-group">\r
                <label>Hora In\xEDcio</label>\r
                <input type="time" [(ngModel)]="dia.horaInicio" [name]="'diaIni' + $index" />\r
              </div>\r
              <div class="form-group">\r
                <label>Hora T\xE9rmino</label>\r
                <input type="time" [(ngModel)]="dia.horaFinal" [name]="'diaFim' + $index" />\r
              </div>\r
            </div>\r
            <button type="button" class="btn btn-danger btn-sm" (click)="removerDia($index)">Remover dia</button>\r
          </div>\r
        }\r
      </section>\r
\r
      <section class="form-section">\r
        <div class="section-head">\r
          <h3>Ingressos / Cotas de Apoio (Links Externos)</h3>\r
          <button type="button" class="btn btn-outline btn-sm" (click)="adicionarIngresso()">+ Adicionar Ingresso/Cota</button>\r
        </div>\r
\r
        @for (ing of tiposIngresso; track $index) {\r
          <div class="sub-item">\r
            <div class="form-grid-3">\r
              <div class="form-group">\r
                <label>Nome da Modalidade *</label>\r
                <input type="text" [(ngModel)]="ing.nome" [name]="'ingNome' + $index" placeholder="Pista / VIP / Volunt\xE1rio" />\r
              </div>\r
              <div class="form-group">\r
                <label>Valor (R$ \u2014 0 para gratuito)</label>\r
                <input type="number" min="0" step="0.01" [(ngModel)]="ing.valor" [name]="'ingValor' + $index" />\r
              </div>\r
              <div class="form-group">\r
                <label>Quantidade Dispon\xEDvel</label>\r
                <input type="number" min="0" [(ngModel)]="ing.quantidadeDisponivel" [name]="'ingQtd' + $index" />\r
              </div>\r
            </div>\r
            <div class="form-grid-2">\r
              <div class="form-group">\r
                <label>Benef\xEDcios / Requisitos</label>\r
                <input type="text" [(ngModel)]="ing.beneficios" [name]="'ingBen' + $index" placeholder="Ex.: Certificado, acesso backstage..." />\r
              </div>\r
              <div class="form-group">\r
                <label>Link Externo de Compra ou Inscri\xE7\xE3o</label>\r
                <input type="url" [(ngModel)]="ing.linkCompra" [name]="'ingLink' + $index" placeholder="https://sympla.com.br/..." />\r
              </div>\r
            </div>\r
            <button type="button" class="btn btn-danger btn-sm" (click)="removerIngresso($index)">Remover modalidade</button>\r
          </div>\r
        }\r
      </section>\r
\r
      <div class="modal-footer">\r
        <button type="button" class="btn btn-outline" (click)="fechar.emit()">Cancelar</button>\r
        <button type="submit" class="btn btn-primary" [disabled]="saving()">\r
          {{ saving() ? 'Salvando...' : (eventoEditar ? 'Salvar Altera\xE7\xF5es' : 'Criar Projeto') }}\r
        </button>\r
      </div>\r
    </form>\r
  </div>\r
</div>\r
`, styles: ["/* src/app/components/modal-evento/modal-evento.component.scss */\n.modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 22px 26px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  border-radius: var(--radius-lg) var(--radius-lg) 0 0;\n}\n.modal-header h2 {\n  font-size: 2rem;\n  margin-top: 6px;\n}\n.modal-tag {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.close-btn {\n  background: rgba(255, 255, 255, 0.18);\n  border: none;\n  color: #fff;\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  font-size: 1.5rem;\n  line-height: 1;\n  cursor: pointer;\n}\n.modal-body {\n  padding: 24px 26px;\n  display: flex;\n  flex-direction: column;\n  gap: 22px;\n}\n.form-section {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding-bottom: 18px;\n  border-bottom: 1px solid var(--border-color);\n}\n.form-section h3 {\n  font-size: 1.35rem;\n  color: var(--camora-primary);\n}\n.section-head {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 10px;\n}\n.parking-row {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.checkbox-label {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 600;\n  font-size: 0.9rem;\n  cursor: pointer;\n}\n.checkbox-label input {\n  width: 18px;\n  height: 18px;\n}\n.parking-price {\n  min-width: 220px;\n}\n.sub-item {\n  background: #FAF8FE;\n  border: 1px solid var(--border-color);\n  border-radius: var(--radius-sm);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.modal-footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.section-hint {\n  margin: -6px 0 2px;\n  font-size: 0.86rem;\n  color: var(--text-muted);\n}\n.creator-logo-area {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 14px;\n  background: #FAF8FE;\n  border: 1.5px dashed var(--border-color);\n  border-radius: var(--radius-sm);\n  flex-wrap: wrap;\n}\n.creator-logo-preview {\n  width: 84px;\n  height: 84px;\n  border-radius: 14px;\n  background: #fff;\n  border: 1px solid var(--border-color);\n  display: grid;\n  place-items: center;\n  overflow: hidden;\n  flex-shrink: 0;\n}\n.creator-logo-preview img {\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  padding: 6px;\n}\n.creator-logo-preview span {\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: var(--text-muted);\n  text-align: center;\n  padding: 4px;\n}\n.creator-logo-controls {\n  flex: 1;\n  min-width: 240px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.creator-logo-actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.upload-label {\n  cursor: pointer;\n}\n/*# sourceMappingURL=modal-evento.component.css.map */\n"] }]
  }], null, { eventoEditar: [{
    type: Input
  }], tematicas: [{
    type: Input
  }], ambitoInicial: [{
    type: Input
  }], fechar: [{
    type: Output
  }], salvo: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModalEventoComponent, { className: "ModalEventoComponent", filePath: "src/app/components/modal-evento/modal-evento.component.ts", lineNumber: 24 });
})();

// src/app/components/modal-ong/modal-ong.component.ts
var ModalOngComponent = class _ModalOngComponent {
  ongService = inject(OngService);
  toast = inject(ToastService);
  ong;
  fechar = new EventEmitter();
  salvo = new EventEmitter();
  saving = signal(false);
  nome = "";
  descricao = "";
  contatoEmail = "";
  telefone = "";
  redesSociais = "";
  site = "";
  cep = "";
  logradouro = "";
  bairro = "";
  cidade = "";
  uf = "";
  ngOnInit() {
    this.nome = this.ong.nome;
    this.descricao = this.ong.descricao || "";
    this.contatoEmail = this.ong.dadosContato?.email || "";
    this.telefone = this.ong.dadosContato?.telefone || "";
    this.redesSociais = this.ong.dadosContato?.redesSociais || "";
    this.site = this.ong.dadosContato?.site || "";
    this.cep = this.ong.local?.cep || "";
    this.logradouro = this.ong.local?.logradouro || "";
    this.bairro = this.ong.local?.bairro || "";
    this.cidade = this.ong.local?.cidade || "";
    this.uf = this.ong.local?.uf || "";
  }
  submit() {
    if (!this.nome.trim()) {
      this.toast.error("O nome da ONG \xE9 obrigat\xF3rio.");
      return;
    }
    const payload = {
      nome: this.nome.trim(),
      descricao: this.descricao.trim(),
      dadosContato: {
        email: this.contatoEmail.trim(),
        telefone: this.telefone.trim(),
        redesSociais: this.redesSociais.trim(),
        site: this.site.trim()
      },
      local: __spreadProps(__spreadValues({}, this.ong.local), {
        cep: this.cep.trim(),
        logradouro: this.logradouro.trim(),
        bairro: this.bairro.trim(),
        cidade: this.cidade.trim(),
        uf: this.uf.trim().toUpperCase()
      })
    };
    this.saving.set(true);
    this.ongService.atualizarMeuPerfil(payload).subscribe({
      next: (res) => {
        this.saving.set(false);
        this.toast.success("Dados da ONG atualizados!");
        this.salvo.emit(res);
      },
      error: (err) => {
        this.saving.set(false);
        this.toast.error(err?.error?.mensagem || "Erro ao atualizar dados da ONG.");
      }
    });
  }
  static \u0275fac = function ModalOngComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModalOngComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModalOngComponent, selectors: [["app-modal-ong"]], inputs: { ong: "ong" }, outputs: { fechar: "fechar", salvo: "salvo" }, decls: 64, vars: 13, consts: [[1, "modal-backdrop", 3, "click"], [1, "modal-panel", "ong-modal", 3, "click"], [1, "modal-header"], [1, "badge", "modal-tag"], [1, "font-display"], ["type", "button", 1, "close-btn", 3, "click"], [1, "modal-body", 3, "ngSubmit"], [1, "form-group"], ["type", "text", "name", "nome", "required", "", 3, "ngModelChange", "ngModel"], ["name", "descricao", "rows", "3", 3, "ngModelChange", "ngModel"], [1, "form-grid-2"], ["type", "email", "name", "contatoEmail", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "telefone", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "redesSociais", "placeholder", "@suaong", 3, "ngModelChange", "ngModel"], ["type", "url", "name", "site", "placeholder", "https://...", 3, "ngModelChange", "ngModel"], [1, "form-grid-3"], ["type", "text", "name", "cidade", 3, "ngModelChange", "ngModel"], ["type", "text", "maxlength", "2", "name", "uf", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "cep", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "logradouro", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "bairro", 3, "ngModelChange", "ngModel"], [1, "modal-footer"], ["type", "button", 1, "btn", "btn-outline", 3, "click"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"]], template: function ModalOngComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275listener("click", function ModalOngComponent_Template_div_click_0_listener() {
        return ctx.fechar.emit();
      });
      \u0275\u0275elementStart(1, "div", 1);
      \u0275\u0275listener("click", function ModalOngComponent_Template_div_click_1_listener($event) {
        return $event.stopPropagation();
      });
      \u0275\u0275elementStart(2, "div", 2)(3, "div")(4, "span", 3);
      \u0275\u0275text(5, "Perfil Institucional ONG");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "h2", 4);
      \u0275\u0275text(7, "Atualizar Dados da ONG");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "button", 5);
      \u0275\u0275listener("click", function ModalOngComponent_Template_button_click_8_listener() {
        return ctx.fechar.emit();
      });
      \u0275\u0275text(9, "\xD7");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(10, "form", 6);
      \u0275\u0275listener("ngSubmit", function ModalOngComponent_Template_form_ngSubmit_10_listener() {
        return ctx.submit();
      });
      \u0275\u0275elementStart(11, "div", 7)(12, "label");
      \u0275\u0275text(13, "Nome da Organiza\xE7\xE3o *");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "input", 8);
      \u0275\u0275twoWayListener("ngModelChange", function ModalOngComponent_Template_input_ngModelChange_14_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.nome, $event) || (ctx.nome = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(15, "div", 7)(16, "label");
      \u0275\u0275text(17, "Descri\xE7\xE3o Institucional & Causas");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "textarea", 9);
      \u0275\u0275twoWayListener("ngModelChange", function ModalOngComponent_Template_textarea_ngModelChange_18_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.descricao, $event) || (ctx.descricao = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(19, "div", 10)(20, "div", 7)(21, "label");
      \u0275\u0275text(22, "E-mail de Contato");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "input", 11);
      \u0275\u0275twoWayListener("ngModelChange", function ModalOngComponent_Template_input_ngModelChange_23_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.contatoEmail, $event) || (ctx.contatoEmail = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 7)(25, "label");
      \u0275\u0275text(26, "Telefone / WhatsApp");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "input", 12);
      \u0275\u0275twoWayListener("ngModelChange", function ModalOngComponent_Template_input_ngModelChange_27_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.telefone, $event) || (ctx.telefone = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(28, "div", 10)(29, "div", 7)(30, "label");
      \u0275\u0275text(31, "Redes Sociais");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "input", 13);
      \u0275\u0275twoWayListener("ngModelChange", function ModalOngComponent_Template_input_ngModelChange_32_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.redesSociais, $event) || (ctx.redesSociais = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(33, "div", 7)(34, "label");
      \u0275\u0275text(35, "Site Oficial");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "input", 14);
      \u0275\u0275twoWayListener("ngModelChange", function ModalOngComponent_Template_input_ngModelChange_36_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.site, $event) || (ctx.site = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(37, "div", 15)(38, "div", 7)(39, "label");
      \u0275\u0275text(40, "Cidade");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(41, "input", 16);
      \u0275\u0275twoWayListener("ngModelChange", function ModalOngComponent_Template_input_ngModelChange_41_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.cidade, $event) || (ctx.cidade = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(42, "div", 7)(43, "label");
      \u0275\u0275text(44, "UF");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(45, "input", 17);
      \u0275\u0275twoWayListener("ngModelChange", function ModalOngComponent_Template_input_ngModelChange_45_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.uf, $event) || (ctx.uf = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(46, "div", 7)(47, "label");
      \u0275\u0275text(48, "CEP");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(49, "input", 18);
      \u0275\u0275twoWayListener("ngModelChange", function ModalOngComponent_Template_input_ngModelChange_49_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.cep, $event) || (ctx.cep = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(50, "div", 10)(51, "div", 7)(52, "label");
      \u0275\u0275text(53, "Logradouro");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(54, "input", 19);
      \u0275\u0275twoWayListener("ngModelChange", function ModalOngComponent_Template_input_ngModelChange_54_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.logradouro, $event) || (ctx.logradouro = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(55, "div", 7)(56, "label");
      \u0275\u0275text(57, "Bairro");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "input", 20);
      \u0275\u0275twoWayListener("ngModelChange", function ModalOngComponent_Template_input_ngModelChange_58_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.bairro, $event) || (ctx.bairro = $event);
        return $event;
      });
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(59, "div", 21)(60, "button", 22);
      \u0275\u0275listener("click", function ModalOngComponent_Template_button_click_60_listener() {
        return ctx.fechar.emit();
      });
      \u0275\u0275text(61, "Cancelar");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(62, "button", 23);
      \u0275\u0275text(63);
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(14);
      \u0275\u0275twoWayProperty("ngModel", ctx.nome);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.descricao);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.contatoEmail);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.telefone);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.redesSociais);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.site);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.cidade);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.uf);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.cep);
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.logradouro);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.bairro);
      \u0275\u0275advance(4);
      \u0275\u0275property("disabled", ctx.saving());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.saving() ? "Salvando..." : "Salvar Dados da ONG", " ");
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, MaxLengthValidator, NgModel, NgForm], styles: ["\n\n.ong-modal[_ngcontent-%COMP%] {\n  width: min(680px, 100%);\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 20px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  border-radius: var(--radius-lg) var(--radius-lg) 0 0;\n}\n.modal-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.9rem;\n  margin-top: 6px;\n}\n.modal-tag[_ngcontent-%COMP%] {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.18);\n  border: none;\n  color: #fff;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  font-size: 1.4rem;\n  cursor: pointer;\n}\n.modal-body[_ngcontent-%COMP%] {\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 8px;\n}\n/*# sourceMappingURL=modal-ong.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModalOngComponent, [{
    type: Component,
    args: [{ selector: "app-modal-ong", standalone: true, imports: [CommonModule, FormsModule], template: `
    <div class="modal-backdrop" (click)="fechar.emit()">
      <div class="modal-panel ong-modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div>
            <span class="badge modal-tag">Perfil Institucional ONG</span>
            <h2 class="font-display">Atualizar Dados da ONG</h2>
          </div>
          <button type="button" class="close-btn" (click)="fechar.emit()">&times;</button>
        </div>

        <form class="modal-body" (ngSubmit)="submit()">
          <div class="form-group">
            <label>Nome da Organiza\xE7\xE3o *</label>
            <input type="text" [(ngModel)]="nome" name="nome" required />
          </div>

          <div class="form-group">
            <label>Descri\xE7\xE3o Institucional & Causas</label>
            <textarea [(ngModel)]="descricao" name="descricao" rows="3"></textarea>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>E-mail de Contato</label>
              <input type="email" [(ngModel)]="contatoEmail" name="contatoEmail" />
            </div>
            <div class="form-group">
              <label>Telefone / WhatsApp</label>
              <input type="text" [(ngModel)]="telefone" name="telefone" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Redes Sociais</label>
              <input type="text" [(ngModel)]="redesSociais" name="redesSociais" placeholder="@suaong" />
            </div>
            <div class="form-group">
              <label>Site Oficial</label>
              <input type="url" [(ngModel)]="site" name="site" placeholder="https://..." />
            </div>
          </div>

          <div class="form-grid-3">
            <div class="form-group">
              <label>Cidade</label>
              <input type="text" [(ngModel)]="cidade" name="cidade" />
            </div>
            <div class="form-group">
              <label>UF</label>
              <input type="text" maxlength="2" [(ngModel)]="uf" name="uf" />
            </div>
            <div class="form-group">
              <label>CEP</label>
              <input type="text" [(ngModel)]="cep" name="cep" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label>Logradouro</label>
              <input type="text" [(ngModel)]="logradouro" name="logradouro" />
            </div>
            <div class="form-group">
              <label>Bairro</label>
              <input type="text" [(ngModel)]="bairro" name="bairro" />
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-outline" (click)="fechar.emit()">Cancelar</button>
            <button type="submit" class="btn btn-primary" [disabled]="saving()">
              {{ saving() ? 'Salvando...' : 'Salvar Dados da ONG' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `, styles: ["/* angular:styles/component:scss;f8ac2ba474ba914c16dc962f01df0d3bd61084dbe4af7824a833ac1c7b901739;C:/Users/35T2/Documents/Lucas/aaaa/TCC/web/src/app/components/modal-ong/modal-ong.component.ts */\n.ong-modal {\n  width: min(680px, 100%);\n}\n.modal-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 20px 24px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  border-radius: var(--radius-lg) var(--radius-lg) 0 0;\n}\n.modal-header h2 {\n  font-size: 1.9rem;\n  margin-top: 6px;\n}\n.modal-tag {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.close-btn {\n  background: rgba(255, 255, 255, 0.18);\n  border: none;\n  color: #fff;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  font-size: 1.4rem;\n  cursor: pointer;\n}\n.modal-body {\n  padding: 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.modal-footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 8px;\n}\n/*# sourceMappingURL=modal-ong.component.css.map */\n"] }]
  }], null, { ong: [{
    type: Input,
    args: [{ required: true }]
  }], fechar: [{
    type: Output
  }], salvo: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModalOngComponent, { className: "ModalOngComponent", filePath: "src/app/components/modal-ong/modal-ong.component.ts", lineNumber: 113 });
})();

// src/app/pages/area-criador/area-criador.page.ts
var _c0 = (a0) => ["/eventos", a0];
var _forTrack02 = ($index, $item) => $item.id;
function AreaCriadorPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 20);
    \u0275\u0275listener("click", function AreaCriadorPage_Conditional_14_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.modalOngAberto.set(true));
    });
    \u0275\u0275text(1, "Editar ONG");
    \u0275\u0275elementEnd();
  }
}
function AreaCriadorPage_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275element(1, "span", 21);
    \u0275\u0275text(2, " Carregando seus projetos...");
    \u0275\u0275elementEnd();
  }
}
function AreaCriadorPage_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 16)(1, "h3");
    \u0275\u0275text(2, "Voc\xEA ainda n\xE3o criou nenhum evento ou a\xE7\xE3o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, 'Clique em "+ Novo Evento" ou "+ Nova A\xE7\xE3o Social" para publicar sua primeira iniciativa.');
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 22);
    \u0275\u0275listener("click", function AreaCriadorPage_Conditional_40_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.abrirNovo(ctx_r1.auth.userRole() === "ROLE_ONG" ? "ACAO_SOCIAL" : "EVENTO"));
    });
    \u0275\u0275text(6, " Criar primeiro projeto ");
    \u0275\u0275elementEnd()();
  }
}
function AreaCriadorPage_Conditional_41_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 25);
  }
  if (rf & 2) {
    const ev_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("src", ev_r5.logoCriador || (ev_r5.identidadeVisual == null ? null : ev_r5.identidadeVisual.logo), \u0275\u0275sanitizeUrl)("alt", ev_r5.nome);
  }
}
function AreaCriadorPage_Conditional_41_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 39);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ev_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275styleProp("background", ev_r5.tematica.corHex || "#8338EC");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ev_r5.tematica.nome, " ");
  }
}
function AreaCriadorPage_Conditional_41_For_2_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 40);
    \u0275\u0275listener("click", function AreaCriadorPage_Conditional_41_For_2_Conditional_19_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ev_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.publicar(ev_r5));
    });
    \u0275\u0275text(1, "Publicar");
    \u0275\u0275elementEnd();
  }
}
function AreaCriadorPage_Conditional_41_For_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function AreaCriadorPage_Conditional_41_For_2_Conditional_20_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ev_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.despublicar(ev_r5));
    });
    \u0275\u0275text(1, "Despublicar");
    \u0275\u0275elementEnd();
  }
}
function AreaCriadorPage_Conditional_41_For_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 38);
    \u0275\u0275listener("click", function AreaCriadorPage_Conditional_41_For_2_Conditional_21_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ev_r5 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cancelar(ev_r5));
    });
    \u0275\u0275text(1, "Cancelar");
    \u0275\u0275elementEnd();
  }
}
function AreaCriadorPage_Conditional_41_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 23)(1, "div", 24);
    \u0275\u0275template(2, AreaCriadorPage_Conditional_41_For_2_Conditional_2_Template, 1, 2, "img", 25);
    \u0275\u0275elementStart(3, "div", 26)(4, "div", 27)(5, "span", 28);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 29);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, AreaCriadorPage_Conditional_41_For_2_Conditional_9_Template, 2, 3, "span", 30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "h3", 3)(11, "a", 31);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "p", 32);
    \u0275\u0275text(14);
    \u0275\u0275pipe(15, "date");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(16, "div", 33)(17, "button", 34);
    \u0275\u0275listener("click", function AreaCriadorPage_Conditional_41_For_2_Template_button_click_17_listener() {
      const ev_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.abrirEdicao(ev_r5));
    });
    \u0275\u0275text(18, "Editar");
    \u0275\u0275elementEnd();
    \u0275\u0275template(19, AreaCriadorPage_Conditional_41_For_2_Conditional_19_Template, 2, 0, "button", 35)(20, AreaCriadorPage_Conditional_41_For_2_Conditional_20_Template, 2, 0, "button", 36)(21, AreaCriadorPage_Conditional_41_For_2_Conditional_21_Template, 2, 0, "button", 37);
    \u0275\u0275elementStart(22, "button", 38);
    \u0275\u0275listener("click", function AreaCriadorPage_Conditional_41_For_2_Template_button_click_22_listener() {
      const ev_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.excluir(ev_r5));
    });
    \u0275\u0275text(23, "Excluir");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ev_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ev_r5.logoCriador || (ev_r5.identidadeVisual == null ? null : ev_r5.identidadeVisual.logo) ? 2 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classMap("status-" + ev_r5.status.toLowerCase());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ev_r5.status);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ev_r5.tipoAmbito === "ACAO_SOCIAL" ? "A\xE7\xE3o Social" : "Evento");
    \u0275\u0275advance();
    \u0275\u0275conditional(ev_r5.tematica ? 9 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(16, _c0, ev_r5.id));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ev_r5.nome);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3(" ", \u0275\u0275pipeBind2(15, 13, ev_r5.dataInicio, "dd/MM/yyyy HH:mm"), " \u2022 ", (ev_r5.local == null ? null : ev_r5.local.cidade) || "Cidade n\xE3o informada", "", (ev_r5.local == null ? null : ev_r5.local.uf) ? " / " + (ev_r5.local == null ? null : ev_r5.local.uf) : "", " ");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ev_r5.status !== "PUBLICADO" ? 19 : 20);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ev_r5.status !== "CANCELADO" ? 21 : -1);
  }
}
function AreaCriadorPage_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 17);
    \u0275\u0275repeaterCreate(1, AreaCriadorPage_Conditional_41_For_2_Template, 24, 18, "article", 23, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.eventos());
  }
}
function AreaCriadorPage_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-modal-evento", 41);
    \u0275\u0275listener("fechar", function AreaCriadorPage_Conditional_42_Template_app_modal_evento_fechar_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.modalEventoAberto.set(false));
    })("salvo", function AreaCriadorPage_Conditional_42_Template_app_modal_evento_salvo_0_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.aoSalvarEvento($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("eventoEditar", ctx_r1.eventoEmEdicao())("tematicas", ctx_r1.tematicas())("ambitoInicial", ctx_r1.ambitoModal());
  }
}
function AreaCriadorPage_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-modal-ong", 42);
    \u0275\u0275listener("fechar", function AreaCriadorPage_Conditional_43_Template_app_modal_ong_fechar_0_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.modalOngAberto.set(false));
    })("salvo", function AreaCriadorPage_Conditional_43_Template_app_modal_ong_salvo_0_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.aoSalvarOng($event));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ong", ctx_r1.ongPerfil());
  }
}
var AreaCriadorPage = class _AreaCriadorPage {
  eventoService = inject(EventoService);
  tematicaService = inject(TematicaService);
  auth = inject(AuthService);
  ongService = inject(OngService);
  produtorService = inject(ProdutorService);
  theme = inject(ThemeService);
  toast = inject(ToastService);
  loading = signal(true);
  eventos = signal([]);
  tematicas = signal([]);
  ongPerfil = signal(null);
  modalEventoAberto = signal(false);
  eventoEmEdicao = signal(null);
  ambitoModal = signal("EVENTO");
  modalOngAberto = signal(false);
  totalPublicados = computed(() => this.eventos().filter((e) => e.status === "PUBLICADO").length);
  totalRascunhos = computed(() => this.eventos().filter((e) => e.status === "RASCUNHO").length);
  totalCancelados = computed(() => this.eventos().filter((e) => e.status === "CANCELADO").length);
  ngOnInit() {
    this.carregarDados();
  }
  carregarDados() {
    this.loading.set(true);
    this.tematicaService.listarTodas().subscribe({
      next: (list) => this.tematicas.set(list),
      error: () => {
      }
    });
    this.eventoService.listarMeusEventos().subscribe({
      next: (list) => {
        this.eventos.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error("Erro ao carregar seus projetos.");
      }
    });
    if (this.auth.userRole() === "ROLE_ONG") {
      this.ongService.meuPerfil().subscribe({
        next: (ong) => {
          this.ongPerfil.set(ong);
          this.theme.applyIdentity(ong.identidadeVisual);
        },
        error: () => {
        }
      });
    } else if (this.auth.userRole() === "ROLE_PRODUCER") {
      this.produtorService.meuPerfil().subscribe({
        next: (prod) => this.theme.applyIdentity(prod.identidadeVisual),
        error: () => {
        }
      });
    }
  }
  abrirNovo(ambito) {
    this.eventoEmEdicao.set(null);
    this.ambitoModal.set(ambito);
    this.modalEventoAberto.set(true);
  }
  abrirEdicao(evento) {
    this.eventoEmEdicao.set(evento);
    this.ambitoModal.set(evento.tipoAmbito);
    this.modalEventoAberto.set(true);
  }
  aoSalvarEvento(salvo) {
    this.modalEventoAberto.set(false);
    this.eventoEmEdicao.set(null);
    this.eventos.update((list) => {
      const exists = list.some((e) => e.id === salvo.id);
      return exists ? list.map((e) => e.id === salvo.id ? salvo : e) : [salvo, ...list];
    });
  }
  publicar(ev) {
    this.eventoService.publicar(ev.id).subscribe({
      next: (updated) => {
        this.substituirEvento(updated);
        this.toast.success(`"${updated.nome}" publicado na vitrine!`);
      },
      error: (err) => this.toast.error(err?.error?.mensagem || "Falha ao publicar.")
    });
  }
  despublicar(ev) {
    this.eventoService.despublicar(ev.id).subscribe({
      next: (updated) => {
        this.substituirEvento(updated);
        this.toast.show(`"${updated.nome}" movido para rascunho.`, "info");
      },
      error: (err) => this.toast.error(err?.error?.mensagem || "Falha ao despublicar.")
    });
  }
  cancelar(ev) {
    this.eventoService.cancelar(ev.id).subscribe({
      next: (updated) => {
        this.substituirEvento(updated);
        this.toast.show(`"${updated.nome}" cancelado. Seguidores foram notificados.`, "info");
      },
      error: (err) => this.toast.error(err?.error?.mensagem || "Falha ao cancelar.")
    });
  }
  excluir(ev) {
    if (!confirm(`Deseja realmente excluir "${ev.nome}"?`))
      return;
    this.eventoService.excluir(ev.id).subscribe({
      next: () => {
        this.eventos.update((list) => list.filter((e) => e.id !== ev.id));
        this.toast.success("Projeto exclu\xEDdo.");
      },
      error: (err) => this.toast.error(err?.error?.mensagem || "Erro ao excluir projeto.")
    });
  }
  aoSalvarOng(ong) {
    this.ongPerfil.set(ong);
    this.modalOngAberto.set(false);
    this.auth.atualizarIdentidadeSessao(ong.identidadeVisual || this.theme.activeIdentity(), ong.nome);
  }
  substituirEvento(updated) {
    this.eventos.update((list) => list.map((e) => e.id === updated.id ? updated : e));
  }
  static \u0275fac = function AreaCriadorPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AreaCriadorPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AreaCriadorPage, selectors: [["app-area-criador-page"]], decls: 44, vars: 9, consts: [[1, "creator-hero"], [1, "container", "hero-flex"], [1, "badge", "hero-tag"], [1, "font-display"], [1, "hero-buttons"], ["type", "button", 1, "btn", "btn-accent", 3, "click"], ["type", "button", 1, "btn", "btn-magenta", 3, "click"], ["type", "button", 1, "btn", "btn-ghost"], ["routerLink", "/identidade-visual", 1, "btn", "btn-ghost"], [1, "container", "dashboard-body"], [1, "kpi-grid"], [1, "kpi-card", "surface-card"], [1, "font-display", 2, "color", "#15803D"], [1, "font-display", 2, "color", "#D97706"], [1, "font-display", 2, "color", "#B91C1C"], [1, "loader-bar"], [1, "empty-state"], [1, "projects-list"], [3, "eventoEditar", "tematicas", "ambitoInicial"], [3, "ong"], ["type", "button", 1, "btn", "btn-ghost", 3, "click"], [1, "spinner"], ["type", "button", 1, "btn", "btn-primary", 3, "click"], [1, "project-row", "surface-card"], [1, "project-main"], [1, "project-creator-logo", 3, "src", "alt"], [1, "project-info"], [1, "badges-line"], [1, "badge", "status-badge"], [1, "badge", "type-badge"], [1, "badge", 2, "color", "#fff", 3, "background"], [3, "routerLink"], [1, "project-meta"], [1, "project-actions"], ["type", "button", 1, "btn", "btn-outline", "btn-sm", 3, "click"], ["type", "button", 1, "btn", "btn-primary", "btn-sm"], ["type", "button", 1, "btn", "btn-outline", "btn-sm"], ["type", "button", 1, "btn", "btn-danger", "btn-sm"], ["type", "button", 1, "btn", "btn-danger", "btn-sm", 3, "click"], [1, "badge", 2, "color", "#fff"], ["type", "button", 1, "btn", "btn-primary", "btn-sm", 3, "click"], [3, "fechar", "salvo", "eventoEditar", "tematicas", "ambitoInicial"], [3, "fechar", "salvo", "ong"]], template: function AreaCriadorPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div")(3, "span", 2);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "h1", 3);
      \u0275\u0275text(6, "\xC1rea do Criador");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p");
      \u0275\u0275text(8, "Gerencie eventos, a\xE7\xF5es sociais, status de publica\xE7\xE3o e identidade visual da sua organiza\xE7\xE3o.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div", 4)(10, "button", 5);
      \u0275\u0275listener("click", function AreaCriadorPage_Template_button_click_10_listener() {
        return ctx.abrirNovo("EVENTO");
      });
      \u0275\u0275text(11, "+ Novo Evento");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "button", 6);
      \u0275\u0275listener("click", function AreaCriadorPage_Template_button_click_12_listener() {
        return ctx.abrirNovo("ACAO_SOCIAL");
      });
      \u0275\u0275text(13, "+ Nova A\xE7\xE3o Social");
      \u0275\u0275elementEnd();
      \u0275\u0275template(14, AreaCriadorPage_Conditional_14_Template, 2, 0, "button", 7);
      \u0275\u0275elementStart(15, "a", 8);
      \u0275\u0275text(16, "Personalizar White-Label");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(17, "section", 9)(18, "div", 10)(19, "div", 11)(20, "span");
      \u0275\u0275text(21, "Total de Projetos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "strong", 3);
      \u0275\u0275text(23);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 11)(25, "span");
      \u0275\u0275text(26, "Publicados");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "strong", 12);
      \u0275\u0275text(28);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "div", 11)(30, "span");
      \u0275\u0275text(31, "Rascunhos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "strong", 13);
      \u0275\u0275text(33);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "div", 11)(35, "span");
      \u0275\u0275text(36, "Cancelados");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "strong", 14);
      \u0275\u0275text(38);
      \u0275\u0275elementEnd()()();
      \u0275\u0275template(39, AreaCriadorPage_Conditional_39_Template, 3, 0, "div", 15)(40, AreaCriadorPage_Conditional_40_Template, 7, 0, "div", 16)(41, AreaCriadorPage_Conditional_41_Template, 3, 0, "div", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275template(42, AreaCriadorPage_Conditional_42_Template, 1, 3, "app-modal-evento", 18)(43, AreaCriadorPage_Conditional_43_Template, 1, 1, "app-modal-ong", 19);
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate1(" ", ctx.auth.userRole() === "ROLE_ONG" ? "Painel da ONG" : "Painel do Produtor", " ");
      \u0275\u0275advance(10);
      \u0275\u0275conditional(ctx.auth.userRole() === "ROLE_ONG" && ctx.ongPerfil() ? 14 : -1);
      \u0275\u0275advance(9);
      \u0275\u0275textInterpolate(ctx.eventos().length);
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.totalPublicados());
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.totalRascunhos());
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.totalCancelados());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loading() ? 39 : ctx.eventos().length === 0 ? 40 : 41);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.modalEventoAberto() ? 42 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.modalOngAberto() && ctx.ongPerfil() ? 43 : -1);
    }
  }, dependencies: [CommonModule, DatePipe, RouterLink, ModalEventoComponent, ModalOngComponent], styles: ["\n\n.creator-hero[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  padding: 40px 0;\n  border-bottom: 4px solid var(--camora-accent);\n}\n.creator-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.8rem;\n  margin: 8px 0 6px;\n}\n.creator-hero[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  opacity: 0.9;\n}\n.hero-tag[_ngcontent-%COMP%] {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.hero-flex[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.hero-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.dashboard-body[_ngcontent-%COMP%] {\n  margin-top: -20px;\n}\n.kpi-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 16px;\n  margin-bottom: 28px;\n}\n.kpi-card[_ngcontent-%COMP%] {\n  padding: 18px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.kpi-card[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  text-transform: uppercase;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.kpi-card[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 2.4rem;\n  color: var(--camora-primary);\n}\n.projects-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.project-row[_ngcontent-%COMP%] {\n  padding: 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 18px;\n  flex-wrap: wrap;\n}\n.project-main[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex: 1;\n  min-width: 240px;\n}\n.project-creator-logo[_ngcontent-%COMP%] {\n  width: 54px;\n  height: 54px;\n  border-radius: 12px;\n  object-fit: contain;\n  background: #fff;\n  border: 1px solid var(--border-color);\n  padding: 4px;\n  flex-shrink: 0;\n}\n.project-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.project-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.7rem;\n  color: var(--text-main);\n}\n.project-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: var(--camora-primary);\n}\n.badges-line[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.status-publicado[_ngcontent-%COMP%] {\n  background: #DCFCE7;\n  color: #166534;\n}\n.status-rascunho[_ngcontent-%COMP%] {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.status-cancelado[_ngcontent-%COMP%] {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.type-badge[_ngcontent-%COMP%] {\n  background: var(--bg-subtle);\n  color: var(--camora-primary);\n}\n.project-meta[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.86rem;\n  color: var(--text-muted);\n}\n.project-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n/*# sourceMappingURL=area-criador.page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AreaCriadorPage, [{
    type: Component,
    args: [{ selector: "app-area-criador-page", standalone: true, imports: [CommonModule, RouterLink, ModalEventoComponent, ModalOngComponent], template: `<section class="creator-hero">\r
  <div class="container hero-flex">\r
    <div>\r
      <span class="badge hero-tag">\r
        {{ auth.userRole() === 'ROLE_ONG' ? 'Painel da ONG' : 'Painel do Produtor' }}\r
      </span>\r
      <h1 class="font-display">\xC1rea do Criador</h1>\r
      <p>Gerencie eventos, a\xE7\xF5es sociais, status de publica\xE7\xE3o e identidade visual da sua organiza\xE7\xE3o.</p>\r
    </div>\r
\r
    <div class="hero-buttons">\r
      <button type="button" class="btn btn-accent" (click)="abrirNovo('EVENTO')">+ Novo Evento</button>\r
      <button type="button" class="btn btn-magenta" (click)="abrirNovo('ACAO_SOCIAL')">+ Nova A\xE7\xE3o Social</button>\r
      @if (auth.userRole() === 'ROLE_ONG' && ongPerfil()) {\r
        <button type="button" class="btn btn-ghost" (click)="modalOngAberto.set(true)">Editar ONG</button>\r
      }\r
      <a routerLink="/identidade-visual" class="btn btn-ghost">Personalizar White-Label</a>\r
    </div>\r
  </div>\r
</section>\r
\r
<section class="container dashboard-body">\r
  <div class="kpi-grid">\r
    <div class="kpi-card surface-card">\r
      <span>Total de Projetos</span>\r
      <strong class="font-display">{{ eventos().length }}</strong>\r
    </div>\r
    <div class="kpi-card surface-card">\r
      <span>Publicados</span>\r
      <strong class="font-display" style="color:#15803D">{{ totalPublicados() }}</strong>\r
    </div>\r
    <div class="kpi-card surface-card">\r
      <span>Rascunhos</span>\r
      <strong class="font-display" style="color:#D97706">{{ totalRascunhos() }}</strong>\r
    </div>\r
    <div class="kpi-card surface-card">\r
      <span>Cancelados</span>\r
      <strong class="font-display" style="color:#B91C1C">{{ totalCancelados() }}</strong>\r
    </div>\r
  </div>\r
\r
  @if (loading()) {\r
    <div class="loader-bar"><span class="spinner"></span> Carregando seus projetos...</div>\r
  } @else if (eventos().length === 0) {\r
    <div class="empty-state">\r
      <h3>Voc\xEA ainda n\xE3o criou nenhum evento ou a\xE7\xE3o</h3>\r
      <p>Clique em "+ Novo Evento" ou "+ Nova A\xE7\xE3o Social" para publicar sua primeira iniciativa.</p>\r
      <button type="button" class="btn btn-primary" (click)="abrirNovo(auth.userRole() === 'ROLE_ONG' ? 'ACAO_SOCIAL' : 'EVENTO')">\r
        Criar primeiro projeto\r
      </button>\r
    </div>\r
  } @else {\r
    <div class="projects-list">\r
      @for (ev of eventos(); track ev.id) {\r
        <article class="project-row surface-card">\r
          <div class="project-main">\r
            @if (ev.logoCriador || ev.identidadeVisual?.logo) {\r
              <img\r
                [src]="ev.logoCriador || ev.identidadeVisual?.logo"\r
                [alt]="ev.nome"\r
                class="project-creator-logo"\r
              />\r
            }\r
            <div class="project-info">\r
            <div class="badges-line">\r
              <span class="badge status-badge" [class]="'status-' + ev.status.toLowerCase()">{{ ev.status }}</span>\r
              <span class="badge type-badge">{{ ev.tipoAmbito === 'ACAO_SOCIAL' ? 'A\xE7\xE3o Social' : 'Evento' }}</span>\r
              @if (ev.tematica) {\r
                <span class="badge" [style.background]="ev.tematica.corHex || '#8338EC'" style="color:#fff">\r
                  {{ ev.tematica.nome }}\r
                </span>\r
              }\r
            </div>\r
\r
            <h3 class="font-display">\r
              <a [routerLink]="['/eventos', ev.id]">{{ ev.nome }}</a>\r
            </h3>\r
\r
            <p class="project-meta">\r
              {{ ev.dataInicio | date: 'dd/MM/yyyy HH:mm' }} &bull;\r
              {{ ev.local?.cidade || 'Cidade n\xE3o informada' }}{{ ev.local?.uf ? ' / ' + ev.local?.uf : '' }}\r
            </p>\r
            </div>\r
          </div>\r
\r
          <div class="project-actions">\r
            <button type="button" class="btn btn-outline btn-sm" (click)="abrirEdicao(ev)">Editar</button>\r
            @if (ev.status !== 'PUBLICADO') {\r
              <button type="button" class="btn btn-primary btn-sm" (click)="publicar(ev)">Publicar</button>\r
            } @else {\r
              <button type="button" class="btn btn-outline btn-sm" (click)="despublicar(ev)">Despublicar</button>\r
            }\r
            @if (ev.status !== 'CANCELADO') {\r
              <button type="button" class="btn btn-danger btn-sm" (click)="cancelar(ev)">Cancelar</button>\r
            }\r
            <button type="button" class="btn btn-danger btn-sm" (click)="excluir(ev)">Excluir</button>\r
          </div>\r
        </article>\r
      }\r
    </div>\r
  }\r
</section>\r
\r
@if (modalEventoAberto()) {\r
  <app-modal-evento\r
    [eventoEditar]="eventoEmEdicao()"\r
    [tematicas]="tematicas()"\r
    [ambitoInicial]="ambitoModal()"\r
    (fechar)="modalEventoAberto.set(false)"\r
    (salvo)="aoSalvarEvento($event)"\r
  ></app-modal-evento>\r
}\r
\r
@if (modalOngAberto() && ongPerfil()) {\r
  <app-modal-ong\r
    [ong]="ongPerfil()!"\r
    (fechar)="modalOngAberto.set(false)"\r
    (salvo)="aoSalvarOng($event)"\r
  ></app-modal-ong>\r
}\r
`, styles: ["/* src/app/pages/area-criador/area-criador.page.scss */\n.creator-hero {\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary),\n      var(--camora-secondary));\n  color: #fff;\n  padding: 40px 0;\n  border-bottom: 4px solid var(--camora-accent);\n}\n.creator-hero h1 {\n  font-size: 2.8rem;\n  margin: 8px 0 6px;\n}\n.creator-hero p {\n  margin: 0;\n  opacity: 0.9;\n}\n.hero-tag {\n  background: var(--camora-accent);\n  color: #fff;\n}\n.hero-flex {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n.hero-buttons {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.dashboard-body {\n  margin-top: -20px;\n}\n.kpi-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 16px;\n  margin-bottom: 28px;\n}\n.kpi-card {\n  padding: 18px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.kpi-card span {\n  font-size: 0.8rem;\n  text-transform: uppercase;\n  font-weight: 700;\n  color: var(--text-muted);\n}\n.kpi-card strong {\n  font-size: 2.4rem;\n  color: var(--camora-primary);\n}\n.projects-list {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.project-row {\n  padding: 20px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 18px;\n  flex-wrap: wrap;\n}\n.project-main {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex: 1;\n  min-width: 240px;\n}\n.project-creator-logo {\n  width: 54px;\n  height: 54px;\n  border-radius: 12px;\n  object-fit: contain;\n  background: #fff;\n  border: 1px solid var(--border-color);\n  padding: 4px;\n  flex-shrink: 0;\n}\n.project-info {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.project-info h3 {\n  font-size: 1.7rem;\n  color: var(--text-main);\n}\n.project-info h3 a:hover {\n  color: var(--camora-primary);\n}\n.badges-line {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.status-publicado {\n  background: #DCFCE7;\n  color: #166534;\n}\n.status-rascunho {\n  background: #FEF3C7;\n  color: #92400E;\n}\n.status-cancelado {\n  background: #FEE2E2;\n  color: #991B1B;\n}\n.type-badge {\n  background: var(--bg-subtle);\n  color: var(--camora-primary);\n}\n.project-meta {\n  margin: 0;\n  font-size: 0.86rem;\n  color: var(--text-muted);\n}\n.project-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n/*# sourceMappingURL=area-criador.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AreaCriadorPage, { className: "AreaCriadorPage", filePath: "src/app/pages/area-criador/area-criador.page.ts", lineNumber: 22 });
})();
export {
  AreaCriadorPage
};
//# sourceMappingURL=chunk-3H47XOYO.js.map
