import {
  UsuarioService
} from "./chunk-G46B477I.js";
import {
  AuthService,
  ToastService
} from "./chunk-S7UCJKTX.js";
import {
  EventoService
} from "./chunk-CO56TYZG.js";
import {
  ActivatedRoute,
  CommonModule,
  Component,
  DatePipe,
  RouterLink,
  ThemeService,
  __spreadProps,
  __spreadValues,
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
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreadContextLet,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate3
} from "./chunk-OECZ42HB.js";

// src/app/pages/detalhes-evento/detalhes-evento.page.ts
var _c0 = (a0) => ["/produtores", a0];
function DetalhesEventoPage_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275element(1, "span", 2);
    \u0275\u0275text(2, " Carregando detalhes do evento...");
    \u0275\u0275elementEnd();
  }
}
function DetalhesEventoPage_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1)(1, "div", 3)(2, "h3");
    \u0275\u0275text(3, "Evento n\xE3o encontrado");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 4);
    \u0275\u0275text(5, "Voltar para a vitrine");
    \u0275\u0275elementEnd()()();
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 27);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275styleProp("background", ev_r1.tematica.corHex || "#FFBE0B");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ev_r1.tematica.nome, " ");
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 9);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Classifica\xE7\xE3o: ", ev_r1.classificacaoIndicativa, "");
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ev_r1.status);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 12);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("src", ev_r1.logoCriador || (ev_r1.identidadeVisual == null ? null : ev_r1.identidadeVisual.logo), \u0275\u0275sanitizeUrl)("alt", ev_r1.organizadorNome || ev_r1.nome);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_20_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 28);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(2, _c0, ev_r1.organizadorId));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ev_r1.organizadorNome);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_20_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ev_r1.organizadorNome);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1, " Organiza\xE7\xE3o: ");
    \u0275\u0275template(2, DetalhesEventoPage_Conditional_2_Conditional_20_Conditional_2_Template, 2, 4, "a", 28)(3, DetalhesEventoPage_Conditional_2_Conditional_20_Conditional_3_Template, 2, 1, "strong");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ev_r1.organizadorTipo === "PRODUTOR" && ev_r1.organizadorId ? 2 : 3);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 29);
    \u0275\u0275listener("click", function DetalhesEventoPage_Conditional_2_Conditional_22_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.alternarSalvar());
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ev_r1.salvoPeloUsuario ? "Salvo na minha lista" : "Salvar evento", " ");
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 20);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("src", ev_r1.imagemCapaUrl, \u0275\u0275sanitizeUrl)("alt", ev_r1.nome);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_33_For_5_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Intervalo: ", d_r4.horaIntervalo, "");
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_33_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 31)(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275template(6, DetalhesEventoPage_Conditional_2_Conditional_33_For_5_Conditional_6_Template, 2, 1, "span");
    \u0275\u0275elementStart(7, "span");
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const d_r4 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(3, 4, d_r4.data, "dd/MM/yyyy"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("In\xEDcio: ", d_r4.horaInicio, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(d_r4.horaIntervalo ? 6 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Encerramento: ", d_r4.horaFinal, "");
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "h2", 13);
    \u0275\u0275text(2, "Programa\xE7\xE3o por Dia");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 30);
    \u0275\u0275repeaterCreate(4, DetalhesEventoPage_Conditional_2_Conditional_33_For_5_Template, 9, 7, "div", 31, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ev_r1.informacoesDias);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1, "Entrada aberta ou modalidades ainda n\xE3o cadastradas pelo organizador.");
    \u0275\u0275elementEnd();
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_38_For_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ing_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ing_r5.descricao);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_38_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 33);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ing_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Benef\xEDcios: ", ing_r5.beneficios, "");
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_38_For_2_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 36);
    \u0275\u0275text(1, " Acessar inscri\xE7\xE3o / compra ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ing_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("href", ing_r5.linkCompra, \u0275\u0275sanitizeUrl);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_38_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 32)(1, "div")(2, "h3");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275template(4, DetalhesEventoPage_Conditional_2_Conditional_38_For_2_Conditional_4_Template, 2, 1, "p")(5, DetalhesEventoPage_Conditional_2_Conditional_38_For_2_Conditional_5_Template, 2, 1, "span", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "div", 34)(7, "strong", 35);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, DetalhesEventoPage_Conditional_2_Conditional_38_For_2_Conditional_9_Template, 2, 1, "a", 36);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ing_r5 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ing_r5.nome);
    \u0275\u0275advance();
    \u0275\u0275conditional(ing_r5.descricao ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ing_r5.beneficios ? 5 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", (ing_r5.valor || 0) === 0 ? "Gratuito" : "R$ " + ing_r5.valor.toFixed(2).replace(".", ","), " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ing_r5.linkCompra ? 9 : -1);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275repeaterCreate(1, DetalhesEventoPage_Conditional_2_Conditional_38_For_2_Template, 10, 5, "div", 32, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275repeater(ev_r1.tiposIngresso);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_43_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ev_r1.local.complemento);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_43_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 37);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("CEP: ", ev_r1.local.cep, "");
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275template(2, DetalhesEventoPage_Conditional_2_Conditional_43_Conditional_2_Template, 2, 1, "p", 26);
    \u0275\u0275elementStart(3, "p", 26);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275template(5, DetalhesEventoPage_Conditional_2_Conditional_43_Conditional_5_Template, 2, 1, "p", 37);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate3(" ", ev_r1.local.tipoLogradouro, " ", ev_r1.local.logradouro, ", ", ev_r1.local.numero || "s/n", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ev_r1.local.complemento ? 2 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", ev_r1.local.bairro, " \u2014 ", ev_r1.local.cidade, " / ", ev_r1.local.uf, "");
    \u0275\u0275advance();
    \u0275\u0275conditional(ev_r1.local.cep ? 5 : -1);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 23);
    \u0275\u0275text(1, "Endere\xE7o n\xE3o informado.");
    \u0275\u0275elementEnd();
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275textInterpolate1(" Dispon\xEDvel no local (", (ev_r1.valorEstacionamento || 0) === 0 ? "Gratuito" : "R$ " + ev_r1.valorEstacionamento.toFixed(2).replace(".", ","), ") ");
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " N\xE3o informado / Sem estacionamento pr\xF3prio ");
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_55_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("E-mail: ", ev_r1.organizadorContato.email, "");
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_55_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Telefone: ", ev_r1.organizadorContato.telefone, "");
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_55_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Redes: ", ev_r1.organizadorContato.redesSociais, "");
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_55_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 38);
    \u0275\u0275text(1, " Site oficial ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext(2);
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275property("href", ev_r1.organizadorContato.site, \u0275\u0275sanitizeUrl);
  }
}
function DetalhesEventoPage_Conditional_2_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21)(1, "h2", 13);
    \u0275\u0275text(2, "Contato do Organizador");
    \u0275\u0275elementEnd();
    \u0275\u0275template(3, DetalhesEventoPage_Conditional_2_Conditional_55_Conditional_3_Template, 2, 1, "p", 26)(4, DetalhesEventoPage_Conditional_2_Conditional_55_Conditional_4_Template, 2, 1, "p", 26)(5, DetalhesEventoPage_Conditional_2_Conditional_55_Conditional_5_Template, 2, 1, "p", 26)(6, DetalhesEventoPage_Conditional_2_Conditional_55_Conditional_6_Template, 2, 1, "a", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const ev_r1 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ev_r1.organizadorContato.email ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ev_r1.organizadorContato.telefone ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ev_r1.organizadorContato.redesSociais ? 5 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ev_r1.organizadorContato.site ? 6 : -1);
  }
}
function DetalhesEventoPage_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "section", 5)(2, "div", 6)(3, "div", 7);
    \u0275\u0275template(4, DetalhesEventoPage_Conditional_2_Conditional_4_Template, 2, 3, "span", 8);
    \u0275\u0275elementStart(5, "span", 9);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275template(7, DetalhesEventoPage_Conditional_2_Conditional_7_Template, 2, 1, "span", 9)(8, DetalhesEventoPage_Conditional_2_Conditional_8_Template, 2, 1, "span", 10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 11);
    \u0275\u0275template(10, DetalhesEventoPage_Conditional_2_Conditional_10_Template, 1, 2, "img", 12);
    \u0275\u0275elementStart(11, "h1", 13);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 14)(14, "span");
    \u0275\u0275text(15);
    \u0275\u0275pipe(16, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span");
    \u0275\u0275text(18);
    \u0275\u0275pipe(19, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275template(20, DetalhesEventoPage_Conditional_2_Conditional_20_Template, 4, 1, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "div", 15);
    \u0275\u0275template(22, DetalhesEventoPage_Conditional_2_Conditional_22_Template, 2, 1, "button", 16);
    \u0275\u0275elementStart(23, "a", 17);
    \u0275\u0275text(24, "Voltar \xE0 vitrine");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(25, "section", 18)(26, "div", 19);
    \u0275\u0275template(27, DetalhesEventoPage_Conditional_2_Conditional_27_Template, 1, 2, "img", 20);
    \u0275\u0275elementStart(28, "div", 21)(29, "h2", 13);
    \u0275\u0275text(30, "Sobre o Projeto");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "p", 22);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(33, DetalhesEventoPage_Conditional_2_Conditional_33_Template, 6, 0, "div", 21);
    \u0275\u0275elementStart(34, "div", 21)(35, "h2", 13);
    \u0275\u0275text(36, "Ingressos, Cotas e Inscri\xE7\xF5es (Externo)");
    \u0275\u0275elementEnd();
    \u0275\u0275template(37, DetalhesEventoPage_Conditional_2_Conditional_37_Template, 2, 0, "p", 23)(38, DetalhesEventoPage_Conditional_2_Conditional_38_Template, 3, 0, "div", 24);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(39, "aside", 25)(40, "div", 21)(41, "h2", 13);
    \u0275\u0275text(42, "Localiza\xE7\xE3o");
    \u0275\u0275elementEnd();
    \u0275\u0275template(43, DetalhesEventoPage_Conditional_2_Conditional_43_Template, 6, 8)(44, DetalhesEventoPage_Conditional_2_Conditional_44_Template, 2, 0, "p", 23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div", 21)(46, "h2", 13);
    \u0275\u0275text(47, "Estacionamento & Acesso");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "p", 26);
    \u0275\u0275template(49, DetalhesEventoPage_Conditional_2_Conditional_49_Template, 1, 1)(50, DetalhesEventoPage_Conditional_2_Conditional_50_Template, 1, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(51, "p", 26);
    \u0275\u0275text(52, "Classifica\xE7\xE3o indicativa: ");
    \u0275\u0275elementStart(53, "strong");
    \u0275\u0275text(54);
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(55, DetalhesEventoPage_Conditional_2_Conditional_55_Template, 7, 4, "div", 21);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    const ev_r6 = \u0275\u0275storeLet(ctx_r2.evento());
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ev_r6.tematica ? 4 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ev_r6.tipoAmbito === "ACAO_SOCIAL" ? "A\xE7\xE3o Social" : "Evento");
    \u0275\u0275advance();
    \u0275\u0275conditional(ev_r6.classificacaoIndicativa ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ev_r6.status !== "PUBLICADO" ? 8 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ev_r6.logoCriador || (ev_r6.identidadeVisual == null ? null : ev_r6.identidadeVisual.logo) ? 10 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ev_r6.nome);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("In\xEDcio: ", \u0275\u0275pipeBind2(16, 19, ev_r6.dataInicio, "dd/MM/yyyy HH:mm"), "");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("T\xE9rmino: ", \u0275\u0275pipeBind2(19, 22, ev_r6.dataFim, "dd/MM/yyyy HH:mm"), "");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ev_r6.organizadorNome ? 20 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.auth.userRole() === "ROLE_USER" ? 22 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ev_r6.imagemCapaUrl ? 27 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ev_r6.descricao || "Descri\xE7\xE3o detalhada n\xE3o informada pelo organizador.");
    \u0275\u0275advance();
    \u0275\u0275conditional(ev_r6.informacoesDias.length > 0 ? 33 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275conditional(ev_r6.tiposIngresso.length === 0 ? 37 : 38);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ev_r6.local ? 43 : 44);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(ev_r6.estacionamento ? 49 : 50);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ev_r6.classificacaoIndicativa || "Livre");
    \u0275\u0275advance();
    \u0275\u0275conditional(ev_r6.organizadorContato ? 55 : -1);
  }
}
var DetalhesEventoPage = class _DetalhesEventoPage {
  route = inject(ActivatedRoute);
  eventoService = inject(EventoService);
  usuarioService = inject(UsuarioService);
  auth = inject(AuthService);
  theme = inject(ThemeService);
  toast = inject(ToastService);
  loading = signal(true);
  evento = signal(null);
  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    this.eventoService.buscarPorId(id).subscribe({
      next: (ev) => {
        this.evento.set(ev);
        this.theme.applyIdentity(ev.identidadeVisual);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error("Evento n\xE3o encontrado ou indispon\xEDvel.");
      }
    });
  }
  ngOnDestroy() {
    this.theme.resetToDefault();
  }
  alternarSalvar() {
    const ev = this.evento();
    if (!ev)
      return;
    if (this.auth.userRole() !== "ROLE_USER") {
      this.toast.error("Fa\xE7a login como Usu\xE1rio para salvar eventos.");
      return;
    }
    if (ev.salvoPeloUsuario) {
      this.usuarioService.removerEventoSalvo(ev.id).subscribe({
        next: () => {
          this.evento.set(__spreadProps(__spreadValues({}, ev), { salvoPeloUsuario: false }));
          this.toast.show("Evento removido dos salvos.", "info");
        }
      });
    } else {
      this.usuarioService.salvarEvento(ev.id).subscribe({
        next: () => {
          this.evento.set(__spreadProps(__spreadValues({}, ev), { salvoPeloUsuario: true }));
          this.toast.success("Evento salvo para acompanhamento!");
        }
      });
    }
  }
  static \u0275fac = function DetalhesEventoPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DetalhesEventoPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DetalhesEventoPage, selectors: [["app-detalhes-evento-page"]], decls: 3, vars: 1, consts: [[1, "loader-bar"], [1, "container", 2, "padding", "48px 0"], [1, "spinner"], [1, "empty-state"], ["routerLink", "/eventos", 1, "btn", "btn-primary"], [1, "event-hero"], [1, "container", "hero-inner"], [1, "hero-badges"], [1, "badge", 2, "color", "#fff", 3, "background"], [1, "badge", "tag-light"], [1, "badge", 2, "background", "#B91C1C", "color", "#fff"], [1, "hero-title-row"], [1, "creator-event-logo", 3, "src", "alt"], [1, "font-display"], [1, "hero-meta"], [1, "hero-actions"], ["type", "button", 1, "btn", "btn-accent"], ["routerLink", "/eventos", 1, "btn", "btn-ghost"], [1, "container", "details-grid"], [1, "details-main"], [1, "event-cover", "surface-card", 3, "src", "alt"], [1, "surface-card", "block"], [1, "desc-text"], [1, "muted"], [1, "tickets-list"], [1, "details-side"], [1, "loc-line"], [1, "badge", 2, "color", "#fff"], [1, "org-link", 3, "routerLink"], ["type", "button", 1, "btn", "btn-accent", 3, "click"], [1, "dias-list"], [1, "dia-row"], [1, "ticket-item"], [1, "ticket-benefits"], [1, "ticket-right"], [1, "ticket-price"], ["target", "_blank", "rel", "noopener noreferrer", 1, "btn", "btn-accent", "btn-sm", 3, "href"], [1, "loc-cep"], ["target", "_blank", "rel", "noopener noreferrer", 1, "btn", "btn-outline", "btn-sm", 3, "href"]], template: function DetalhesEventoPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275template(0, DetalhesEventoPage_Conditional_0_Template, 3, 0, "div", 0)(1, DetalhesEventoPage_Conditional_1_Template, 6, 0, "div", 1)(2, DetalhesEventoPage_Conditional_2_Template, 56, 25);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.loading() ? 0 : !ctx.evento() ? 1 : 2);
    }
  }, dependencies: [CommonModule, DatePipe, RouterLink], styles: ["\n\n.event-hero[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary) 0%,\n      var(--camora-secondary) 100%);\n  color: #fff;\n  padding: 46px 0;\n  border-bottom: 5px solid var(--camora-accent);\n}\n.event-hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 4.5vw, 3.6rem);\n  margin: 0;\n}\n.hero-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin: 14px 0 12px;\n  flex-wrap: wrap;\n}\n.creator-event-logo[_ngcontent-%COMP%] {\n  width: 68px;\n  height: 68px;\n  border-radius: 16px;\n  object-fit: contain;\n  background: #fff;\n  padding: 6px;\n  border: 2px solid rgba(255, 255, 255, 0.35);\n  box-shadow: var(--shadow-sm);\n  flex-shrink: 0;\n}\n.hero-badges[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.tag-light[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.2);\n  color: #fff;\n}\n.hero-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 18px;\n  font-size: 0.92rem;\n  opacity: 0.92;\n  margin-bottom: 20px;\n}\n.org-link[_ngcontent-%COMP%] {\n  text-decoration: underline;\n  font-weight: 700;\n}\n.hero-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.details-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.6fr 1fr;\n  gap: 24px;\n  margin-top: 32px;\n}\n@media (max-width: 900px) {\n  .details-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.details-main[_ngcontent-%COMP%], \n.details-side[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.event-cover[_ngcontent-%COMP%] {\n  width: 100%;\n  max-height: 360px;\n  object-fit: cover;\n}\n.block[_ngcontent-%COMP%] {\n  padding: 24px;\n}\n.block[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.7rem;\n  color: var(--camora-primary);\n  margin-bottom: 12px;\n}\n.desc-text[_ngcontent-%COMP%] {\n  margin: 0;\n  white-space: pre-line;\n  color: var(--text-main);\n}\n.dias-list[_ngcontent-%COMP%], \n.tickets-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.dia-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 14px;\n  padding: 12px 14px;\n  background: #FAF8FE;\n  border-radius: var(--radius-sm);\n  border: 1px solid var(--border-color);\n  font-size: 0.9rem;\n}\n.ticket-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  padding: 16px;\n  border-radius: var(--radius-sm);\n  border: 1.5px solid var(--border-color);\n  background: #FAF8FE;\n  flex-wrap: wrap;\n}\n.ticket-item[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-family: var(--font-body);\n  font-weight: 700;\n  font-size: 1.05rem;\n  margin: 0 0 4px;\n}\n.ticket-item[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-size: 0.86rem;\n  color: var(--text-muted);\n}\n.ticket-benefits[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: var(--camora-primary);\n  font-weight: 600;\n}\n.ticket-right[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 8px;\n}\n.ticket-price[_ngcontent-%COMP%] {\n  font-size: 1.15rem;\n  color: var(--camora-accent-intense);\n}\n.loc-line[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 0.92rem;\n}\n.loc-cep[_ngcontent-%COMP%], \n.muted[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.85rem;\n  color: var(--text-muted);\n}\n/*# sourceMappingURL=detalhes-evento.page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DetalhesEventoPage, [{
    type: Component,
    args: [{ selector: "app-detalhes-evento-page", standalone: true, imports: [CommonModule, RouterLink], template: `@if (loading()) {\r
  <div class="loader-bar"><span class="spinner"></span> Carregando detalhes do evento...</div>\r
} @else if (!evento()) {\r
  <div class="container" style="padding:48px 0">\r
    <div class="empty-state">\r
      <h3>Evento n\xE3o encontrado</h3>\r
      <a routerLink="/eventos" class="btn btn-primary">Voltar para a vitrine</a>\r
    </div>\r
  </div>\r
} @else {\r
  @let ev = evento()!;\r
  <section class="event-hero">\r
    <div class="container hero-inner">\r
      <div class="hero-badges">\r
        @if (ev.tematica) {\r
          <span class="badge" [style.background]="ev.tematica.corHex || '#FFBE0B'" style="color:#fff">\r
            {{ ev.tematica.nome }}\r
          </span>\r
        }\r
        <span class="badge tag-light">{{ ev.tipoAmbito === 'ACAO_SOCIAL' ? 'A\xE7\xE3o Social' : 'Evento' }}</span>\r
        @if (ev.classificacaoIndicativa) {\r
          <span class="badge tag-light">Classifica\xE7\xE3o: {{ ev.classificacaoIndicativa }}</span>\r
        }\r
        @if (ev.status !== 'PUBLICADO') {\r
          <span class="badge" style="background:#B91C1C;color:#fff">{{ ev.status }}</span>\r
        }\r
      </div>\r
\r
      <div class="hero-title-row">\r
        @if (ev.logoCriador || ev.identidadeVisual?.logo) {\r
          <img\r
            [src]="ev.logoCriador || ev.identidadeVisual?.logo"\r
            [alt]="ev.organizadorNome || ev.nome"\r
            class="creator-event-logo"\r
          />\r
        }\r
        <h1 class="font-display">{{ ev.nome }}</h1>\r
      </div>\r
\r
      <div class="hero-meta">\r
        <span>In\xEDcio: {{ ev.dataInicio | date: 'dd/MM/yyyy HH:mm' }}</span>\r
        <span>T\xE9rmino: {{ ev.dataFim | date: 'dd/MM/yyyy HH:mm' }}</span>\r
        @if (ev.organizadorNome) {\r
          <span>\r
            Organiza\xE7\xE3o:\r
            @if (ev.organizadorTipo === 'PRODUTOR' && ev.organizadorId) {\r
              <a [routerLink]="['/produtores', ev.organizadorId]" class="org-link">{{ ev.organizadorNome }}</a>\r
            } @else {\r
              <strong>{{ ev.organizadorNome }}</strong>\r
            }\r
          </span>\r
        }\r
      </div>\r
\r
      <div class="hero-actions">\r
        @if (auth.userRole() === 'ROLE_USER') {\r
          <button type="button" class="btn btn-accent" (click)="alternarSalvar()">\r
            {{ ev.salvoPeloUsuario ? 'Salvo na minha lista' : 'Salvar evento' }}\r
          </button>\r
        }\r
        <a routerLink="/eventos" class="btn btn-ghost">Voltar \xE0 vitrine</a>\r
      </div>\r
    </div>\r
  </section>\r
\r
  <section class="container details-grid">\r
    <div class="details-main">\r
      @if (ev.imagemCapaUrl) {\r
        <img [src]="ev.imagemCapaUrl" [alt]="ev.nome" class="event-cover surface-card" />\r
      }\r
\r
      <div class="surface-card block">\r
        <h2 class="font-display">Sobre o Projeto</h2>\r
        <p class="desc-text">{{ ev.descricao || 'Descri\xE7\xE3o detalhada n\xE3o informada pelo organizador.' }}</p>\r
      </div>\r
\r
      @if (ev.informacoesDias.length > 0) {\r
        <div class="surface-card block">\r
          <h2 class="font-display">Programa\xE7\xE3o por Dia</h2>\r
          <div class="dias-list">\r
            @for (d of ev.informacoesDias; track $index) {\r
              <div class="dia-row">\r
                <strong>{{ d.data | date: 'dd/MM/yyyy' }}</strong>\r
                <span>In\xEDcio: {{ d.horaInicio }}</span>\r
                @if (d.horaIntervalo) {\r
                  <span>Intervalo: {{ d.horaIntervalo }}</span>\r
                }\r
                <span>Encerramento: {{ d.horaFinal }}</span>\r
              </div>\r
            }\r
          </div>\r
        </div>\r
      }\r
\r
      <div class="surface-card block">\r
        <h2 class="font-display">Ingressos, Cotas e Inscri\xE7\xF5es (Externo)</h2>\r
        @if (ev.tiposIngresso.length === 0) {\r
          <p class="muted">Entrada aberta ou modalidades ainda n\xE3o cadastradas pelo organizador.</p>\r
        } @else {\r
          <div class="tickets-list">\r
            @for (ing of ev.tiposIngresso; track $index) {\r
              <div class="ticket-item">\r
                <div>\r
                  <h3>{{ ing.nome }}</h3>\r
                  @if (ing.descricao) {\r
                    <p>{{ ing.descricao }}</p>\r
                  }\r
                  @if (ing.beneficios) {\r
                    <span class="ticket-benefits">Benef\xEDcios: {{ ing.beneficios }}</span>\r
                  }\r
                </div>\r
                <div class="ticket-right">\r
                  <strong class="ticket-price">\r
                    {{ (ing.valor || 0) === 0 ? 'Gratuito' : ('R$ ' + ing.valor.toFixed(2).replace('.', ',')) }}\r
                  </strong>\r
                  @if (ing.linkCompra) {\r
                    <a [href]="ing.linkCompra" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-sm">\r
                      Acessar inscri\xE7\xE3o / compra\r
                    </a>\r
                  }\r
                </div>\r
              </div>\r
            }\r
          </div>\r
        }\r
      </div>\r
    </div>\r
\r
    <aside class="details-side">\r
      <div class="surface-card block">\r
        <h2 class="font-display">Localiza\xE7\xE3o</h2>\r
        @if (ev.local) {\r
          <p class="loc-line">\r
            {{ ev.local.tipoLogradouro }} {{ ev.local.logradouro }}, {{ ev.local.numero || 's/n' }}\r
          </p>\r
          @if (ev.local.complemento) {\r
            <p class="loc-line">{{ ev.local.complemento }}</p>\r
          }\r
          <p class="loc-line">{{ ev.local.bairro }} \u2014 {{ ev.local.cidade }} / {{ ev.local.uf }}</p>\r
          @if (ev.local.cep) {\r
            <p class="loc-cep">CEP: {{ ev.local.cep }}</p>\r
          }\r
        } @else {\r
          <p class="muted">Endere\xE7o n\xE3o informado.</p>\r
        }\r
      </div>\r
\r
      <div class="surface-card block">\r
        <h2 class="font-display">Estacionamento & Acesso</h2>\r
        <p class="loc-line">\r
          @if (ev.estacionamento) {\r
            Dispon\xEDvel no local\r
            ({{ (ev.valorEstacionamento || 0) === 0 ? 'Gratuito' : ('R$ ' + ev.valorEstacionamento.toFixed(2).replace('.', ',')) }})\r
          } @else {\r
            N\xE3o informado / Sem estacionamento pr\xF3prio\r
          }\r
        </p>\r
        <p class="loc-line">Classifica\xE7\xE3o indicativa: <strong>{{ ev.classificacaoIndicativa || 'Livre' }}</strong></p>\r
      </div>\r
\r
      @if (ev.organizadorContato) {\r
        <div class="surface-card block">\r
          <h2 class="font-display">Contato do Organizador</h2>\r
          @if (ev.organizadorContato.email) {\r
            <p class="loc-line">E-mail: {{ ev.organizadorContato.email }}</p>\r
          }\r
          @if (ev.organizadorContato.telefone) {\r
            <p class="loc-line">Telefone: {{ ev.organizadorContato.telefone }}</p>\r
          }\r
          @if (ev.organizadorContato.redesSociais) {\r
            <p class="loc-line">Redes: {{ ev.organizadorContato.redesSociais }}</p>\r
          }\r
          @if (ev.organizadorContato.site) {\r
            <a [href]="ev.organizadorContato.site" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">\r
              Site oficial\r
            </a>\r
          }\r
        </div>\r
      }\r
    </aside>\r
  </section>\r
}\r
`, styles: ["/* src/app/pages/detalhes-evento/detalhes-evento.page.scss */\n.event-hero {\n  background:\n    linear-gradient(\n      135deg,\n      var(--camora-primary) 0%,\n      var(--camora-secondary) 100%);\n  color: #fff;\n  padding: 46px 0;\n  border-bottom: 5px solid var(--camora-accent);\n}\n.event-hero h1 {\n  font-size: clamp(2.2rem, 4.5vw, 3.6rem);\n  margin: 0;\n}\n.hero-title-row {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin: 14px 0 12px;\n  flex-wrap: wrap;\n}\n.creator-event-logo {\n  width: 68px;\n  height: 68px;\n  border-radius: 16px;\n  object-fit: contain;\n  background: #fff;\n  padding: 6px;\n  border: 2px solid rgba(255, 255, 255, 0.35);\n  box-shadow: var(--shadow-sm);\n  flex-shrink: 0;\n}\n.hero-badges {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.tag-light {\n  background: rgba(255, 255, 255, 0.2);\n  color: #fff;\n}\n.hero-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 18px;\n  font-size: 0.92rem;\n  opacity: 0.92;\n  margin-bottom: 20px;\n}\n.org-link {\n  text-decoration: underline;\n  font-weight: 700;\n}\n.hero-actions {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.details-grid {\n  display: grid;\n  grid-template-columns: 1.6fr 1fr;\n  gap: 24px;\n  margin-top: 32px;\n}\n@media (max-width: 900px) {\n  .details-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.details-main,\n.details-side {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n.event-cover {\n  width: 100%;\n  max-height: 360px;\n  object-fit: cover;\n}\n.block {\n  padding: 24px;\n}\n.block h2 {\n  font-size: 1.7rem;\n  color: var(--camora-primary);\n  margin-bottom: 12px;\n}\n.desc-text {\n  margin: 0;\n  white-space: pre-line;\n  color: var(--text-main);\n}\n.dias-list,\n.tickets-list {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n.dia-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 14px;\n  padding: 12px 14px;\n  background: #FAF8FE;\n  border-radius: var(--radius-sm);\n  border: 1px solid var(--border-color);\n  font-size: 0.9rem;\n}\n.ticket-item {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  padding: 16px;\n  border-radius: var(--radius-sm);\n  border: 1.5px solid var(--border-color);\n  background: #FAF8FE;\n  flex-wrap: wrap;\n}\n.ticket-item h3 {\n  font-family: var(--font-body);\n  font-weight: 700;\n  font-size: 1.05rem;\n  margin: 0 0 4px;\n}\n.ticket-item p {\n  margin: 0 0 4px;\n  font-size: 0.86rem;\n  color: var(--text-muted);\n}\n.ticket-benefits {\n  font-size: 0.8rem;\n  color: var(--camora-primary);\n  font-weight: 600;\n}\n.ticket-right {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 8px;\n}\n.ticket-price {\n  font-size: 1.15rem;\n  color: var(--camora-accent-intense);\n}\n.loc-line {\n  margin: 0 0 6px;\n  font-size: 0.92rem;\n}\n.loc-cep,\n.muted {\n  margin: 0;\n  font-size: 0.85rem;\n  color: var(--text-muted);\n}\n/*# sourceMappingURL=detalhes-evento.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DetalhesEventoPage, { className: "DetalhesEventoPage", filePath: "src/app/pages/detalhes-evento/detalhes-evento.page.ts", lineNumber: 18 });
})();
export {
  DetalhesEventoPage
};
//# sourceMappingURL=chunk-UQBPM277.js.map
