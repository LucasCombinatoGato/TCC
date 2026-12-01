
import 'package:flutter/material.dart';
import '../models/evento.dart';

class HomeController extends ChangeNotifier {
  List<Evento> eventos = [];

  bool carregando = false;
  String? erro;

  void atualizarEventos(List<Evento> lista) {
    eventos = lista;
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

  void limparEventos() {
    eventos = [];
    erro = null;
    carregando = false;
    notifyListeners();
  }
}
