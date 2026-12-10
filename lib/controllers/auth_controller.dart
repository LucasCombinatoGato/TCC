
import 'package:flutter/material.dart';

class AuthController extends ChangeNotifier {
  bool carregando = false;
  bool autenticado = false;
  String? erro;

  Future<bool> login(String email, String senha) async {
    carregando = true;
    erro = null;
    notifyListeners();

    // A autenticação será conectada à API posteriormente.

    carregando = false;
    notifyListeners();

    return false;
  }

  Future<bool> cadastro({
    required String nome,
    required String email,
    required String senha,
    required String estado,
    required String cidade,
    required String bairro,
  }) async {
    carregando = true;
    erro = null;
    notifyListeners();

    // O cadastro será conectado à API posteriormente.

    carregando = false;
    notifyListeners();

    return false;
  }

  void definirAutenticado(bool valor) {
    autenticado = valor;
    notifyListeners();
  }

  void logout() {
    autenticado = false;
    erro = null;
    notifyListeners();
  }
}
