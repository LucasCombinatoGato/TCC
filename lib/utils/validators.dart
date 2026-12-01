class Validators {
  static String? validarCampo(String? valor) {
    if (valor == null || valor.trim().isEmpty) {
      return 'Campo obrigatório';
    }

    return null;
  }

  static String? validarEmail(String? valor) {
    if (valor == null || valor.trim().isEmpty) {
      return 'Informe seu e-mail';
    }

    final email = valor.trim();

    if (!email.contains('@') ||
        !email.contains('.') ||
        email.startsWith('@') ||
        email.endsWith('.')) {
      return 'E-mail inválido';
    }

    return null;
  }

  static String? validarSenha(String? valor) {
    if (valor == null || valor.isEmpty) {
      return 'Informe sua senha';
    }

    if (valor.length < 6) {
      return 'A senha deve ter pelo menos 6 caracteres';
    }

    return null;
  }
}