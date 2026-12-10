import {
  AuthService,
  ToastService
} from "./chunk-S7UCJKTX.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  RequiredValidator,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-WXOF6UBS.js";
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
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-OECZ42HB.js";

// src/app/pages/login/login.page.ts
var LoginPage = class _LoginPage {
  auth = inject(AuthService);
  toast = inject(ToastService);
  theme = inject(ThemeService);
  router = inject(Router);
  email = "";
  senha = "";
  tipoPerfil = "";
  loading = signal(false);
  entrar() {
    if (!this.email.trim() || !this.senha) {
      this.toast.error("Informe seu e-mail e senha.");
      return;
    }
    this.loading.set(true);
    this.auth.login({
      email: this.email.trim(),
      senha: this.senha,
      tipoPerfil: this.tipoPerfil || null
    }).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.identidadeVisual) {
          this.theme.applyIdentity(res.identidadeVisual);
        }
        this.toast.success(`Bem-vindo(a), ${res.nome}!`);
        if (res.role === "ROLE_PRODUCER" || res.role === "ROLE_ONG") {
          this.router.navigate(["/area-criador"]);
        } else {
          this.router.navigate(["/eventos"]);
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.toast.error(err?.error?.mensagem || "E-mail ou senha inv\xE1lidos.");
      }
    });
  }
  preencherDemo(email, role) {
    this.email = email;
    this.senha = "Camora123!";
    this.tipoPerfil = role;
  }
  static \u0275fac = function LoginPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginPage, selectors: [["app-login-page"]], decls: 45, vars: 5, consts: [[1, "auth-shell", "container"], [1, "auth-card", "surface-card"], [1, "auth-brand"], ["src", "assets/camorasemfundo.png", "alt", "Mascote Camora", "width", "60", "height", "60"], [1, "font-display"], [1, "auth-form", 3, "ngSubmit"], [1, "form-group"], ["for", "tipoPerfil"], ["id", "tipoPerfil", "name", "tipoPerfil", 3, "ngModelChange", "ngModel"], ["value", ""], ["value", "ROLE_PRODUCER"], ["value", "ROLE_ONG"], ["value", "ROLE_USER"], ["for", "email"], ["id", "email", "type", "email", "name", "email", "required", "", "placeholder", "seu@email.com", 3, "ngModelChange", "ngModel"], ["for", "senha"], ["id", "senha", "type", "password", "name", "senha", "required", "", "placeholder", "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], [1, "demo-box"], [1, "demo-buttons"], ["type", "button", 1, "btn", "btn-outline", "btn-sm", 3, "click"], [1, "auth-footer"], ["routerLink", "/cadastro"]], template: function LoginPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section", 0)(1, "div", 1)(2, "div", 2);
      \u0275\u0275element(3, "img", 3);
      \u0275\u0275elementStart(4, "div")(5, "h1", 4);
      \u0275\u0275text(6, "Entrar na Camora");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(7, "form", 5);
      \u0275\u0275listener("ngSubmit", function LoginPage_Template_form_ngSubmit_7_listener() {
        return ctx.entrar();
      });
      \u0275\u0275elementStart(8, "div", 6)(9, "label", 7);
      \u0275\u0275text(10, "Perfil de acesso (opcional)");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "select", 8);
      \u0275\u0275twoWayListener("ngModelChange", function LoginPage_Template_select_ngModelChange_11_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.tipoPerfil, $event) || (ctx.tipoPerfil = $event);
        return $event;
      });
      \u0275\u0275elementStart(12, "option", 9);
      \u0275\u0275text(13, "Detectar automaticamente pelo e-mail");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "option", 10);
      \u0275\u0275text(15, "Produtor de Eventos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "option", 11);
      \u0275\u0275text(17, "ONG");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "option", 12);
      \u0275\u0275text(19, "Usu\xE1rio Explorador");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(20, "div", 6)(21, "label", 13);
      \u0275\u0275text(22, "E-mail");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "input", 14);
      \u0275\u0275twoWayListener("ngModelChange", function LoginPage_Template_input_ngModelChange_23_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.email, $event) || (ctx.email = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "div", 6)(25, "label", 15);
      \u0275\u0275text(26, "Senha");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "input", 16);
      \u0275\u0275twoWayListener("ngModelChange", function LoginPage_Template_input_ngModelChange_27_listener($event) {
        \u0275\u0275twoWayBindingSet(ctx.senha, $event) || (ctx.senha = $event);
        return $event;
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(28, "button", 17);
      \u0275\u0275text(29);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "div", 18)(31, "p")(32, "strong");
      \u0275\u0275text(33, "Contas de demonstra\xE7\xE3o:");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "div", 19)(35, "button", 20);
      \u0275\u0275listener("click", function LoginPage_Template_button_click_35_listener() {
        return ctx.preencherDemo("produtor@camora.com", "ROLE_PRODUCER");
      });
      \u0275\u0275text(36, " Produtor Demo ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "button", 20);
      \u0275\u0275listener("click", function LoginPage_Template_button_click_37_listener() {
        return ctx.preencherDemo("ong@camora.com", "ROLE_ONG");
      });
      \u0275\u0275text(38, " ONG Demo ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "button", 20);
      \u0275\u0275listener("click", function LoginPage_Template_button_click_39_listener() {
        return ctx.preencherDemo("usuario@camora.com", "ROLE_USER");
      });
      \u0275\u0275text(40, " Usu\xE1rio Demo ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(41, "p", 21);
      \u0275\u0275text(42, " Ainda n\xE3o tem conta? ");
      \u0275\u0275elementStart(43, "a", 22);
      \u0275\u0275text(44, "Cadastre-se como Produtor, ONG ou Usu\xE1rio");
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(11);
      \u0275\u0275twoWayProperty("ngModel", ctx.tipoPerfil);
      \u0275\u0275advance(12);
      \u0275\u0275twoWayProperty("ngModel", ctx.email);
      \u0275\u0275advance(4);
      \u0275\u0275twoWayProperty("ngModel", ctx.senha);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.loading());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.loading() ? "Autenticando..." : "Entrar", " ");
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm, RouterLink], styles: ["\n\n.auth-shell[_ngcontent-%COMP%] {\n  padding: 48px 0;\n  display: flex;\n  justify-content: center;\n}\n.auth-card[_ngcontent-%COMP%] {\n  width: min(500px, 100%);\n  padding: 32px;\n  display: flex;\n  flex-direction: column;\n  gap: 22px;\n}\n.auth-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.auth-brand[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 2.3rem;\n  color: var(--camora-primary);\n  margin-top: 4px;\n}\n.auth-tag[_ngcontent-%COMP%] {\n  background: var(--bg-subtle);\n  color: var(--camora-primary);\n}\n.auth-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.demo-box[_ngcontent-%COMP%] {\n  background: #FAF8FE;\n  border: 1px dashed var(--border-color);\n  border-radius: var(--radius-sm);\n  padding: 14px;\n}\n.demo-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 10px;\n  font-size: 0.82rem;\n  color: var(--text-muted);\n}\n.demo-buttons[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.auth-footer[_ngcontent-%COMP%] {\n  text-align: center;\n  margin: 0;\n  font-size: 0.9rem;\n  color: var(--text-muted);\n}\n.auth-footer[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--camora-primary);\n  font-weight: 700;\n}\n/*# sourceMappingURL=login.page.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginPage, [{
    type: Component,
    args: [{ selector: "app-login-page", standalone: true, imports: [CommonModule, FormsModule, RouterLink], template: `<section class="auth-shell container">\r
  <div class="auth-card surface-card">\r
    <div class="auth-brand">\r
      <img src="assets/camorasemfundo.png" alt="Mascote Camora" width="60" height="60" />\r
      <div>\r
        <h1 class="font-display">Entrar na Camora</h1>\r
      </div>\r
    </div>\r
\r
    <form class="auth-form" (ngSubmit)="entrar()">\r
      <div class="form-group">\r
        <label for="tipoPerfil">Perfil de acesso (opcional)</label>\r
        <select id="tipoPerfil" [(ngModel)]="tipoPerfil" name="tipoPerfil">\r
          <option value="">Detectar automaticamente pelo e-mail</option>\r
          <option value="ROLE_PRODUCER">Produtor de Eventos</option>\r
          <option value="ROLE_ONG">ONG</option>\r
          <option value="ROLE_USER">Usu\xE1rio Explorador</option>\r
        </select>\r
      </div>\r
\r
      <div class="form-group">\r
        <label for="email">E-mail</label>\r
        <input id="email" type="email" [(ngModel)]="email" name="email" required placeholder="seu@email.com" />\r
      </div>\r
\r
      <div class="form-group">\r
        <label for="senha">Senha</label>\r
        <input id="senha" type="password" [(ngModel)]="senha" name="senha" required placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" />\r
      </div>\r
\r
      <button type="submit" class="btn btn-primary" [disabled]="loading()">\r
        {{ loading() ? 'Autenticando...' : 'Entrar' }}\r
      </button>\r
    </form>\r
\r
    <div class="demo-box">\r
      <p><strong>Contas de demonstra\xE7\xE3o:</strong></p>\r
      <div class="demo-buttons">\r
        <button type="button" class="btn btn-outline btn-sm" (click)="preencherDemo('produtor@camora.com', 'ROLE_PRODUCER')">\r
          Produtor Demo\r
        </button>\r
        <button type="button" class="btn btn-outline btn-sm" (click)="preencherDemo('ong@camora.com', 'ROLE_ONG')">\r
          ONG Demo\r
        </button>\r
        <button type="button" class="btn btn-outline btn-sm" (click)="preencherDemo('usuario@camora.com', 'ROLE_USER')">\r
          Usu\xE1rio Demo\r
        </button>\r
      </div>\r
    </div>\r
\r
    <p class="auth-footer">\r
      Ainda n\xE3o tem conta? <a routerLink="/cadastro">Cadastre-se como Produtor, ONG ou Usu\xE1rio</a>\r
    </p>\r
  </div>\r
</section>\r
`, styles: ["/* src/app/pages/login/login.page.scss */\n.auth-shell {\n  padding: 48px 0;\n  display: flex;\n  justify-content: center;\n}\n.auth-card {\n  width: min(500px, 100%);\n  padding: 32px;\n  display: flex;\n  flex-direction: column;\n  gap: 22px;\n}\n.auth-brand {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.auth-brand h1 {\n  font-size: 2.3rem;\n  color: var(--camora-primary);\n  margin-top: 4px;\n}\n.auth-tag {\n  background: var(--bg-subtle);\n  color: var(--camora-primary);\n}\n.auth-form {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.demo-box {\n  background: #FAF8FE;\n  border: 1px dashed var(--border-color);\n  border-radius: var(--radius-sm);\n  padding: 14px;\n}\n.demo-box p {\n  margin: 0 0 10px;\n  font-size: 0.82rem;\n  color: var(--text-muted);\n}\n.demo-buttons {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.auth-footer {\n  text-align: center;\n  margin: 0;\n  font-size: 0.9rem;\n  color: var(--text-muted);\n}\n.auth-footer a {\n  color: var(--camora-primary);\n  font-weight: 700;\n}\n/*# sourceMappingURL=login.page.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginPage, { className: "LoginPage", filePath: "src/app/pages/login/login.page.ts", lineNumber: 17 });
})();
export {
  LoginPage
};
//# sourceMappingURL=chunk-2AXXJ6FL.js.map
