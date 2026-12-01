
import 'package:flutter/material.dart';
import '../models/usuario.dart';

class PerfilController extends ChangeNotifier {
  Usuario? usuario;
  bool carregando = false;
  String? erro;

  void carregarUsuario(Usuario dados) {
    usuario = dados;
    erro = null;
    notifyListeners();
  }

  void atualizarUsuario(Usuario dados) {
    usuario = dados;
    erro = null;
    notifyListeners();
  }

  void iniciarCarregamento() {
    carregando = true;
    erro = null;
    notifyListeners();
  }

  void finalizarCarregamento() {
    carregando = false;
    notifyListeners();
  }

  void definirErro(String mensagem) {
    erro = mensagem;
    carregando = false;
    notifyListeners();
  }

  void limparPerfil() {
    usuario = null;
    erro = null;
    carregando = false;
    notifyListeners();
  }
}
