import 'package:flutter/material.dart';
import '../models/notificacao.dart';

class NotificacaoController extends ChangeNotifier {
  List<Notificacao> notificacoes = [];

  int get quantidadeNaoLidas {
    return notificacoes.where((notificacao) => !notificacao.lida).length;
  }

  void carregarNotificacoes(List<Notificacao> lista) {
    notificacoes = lista;
    notifyListeners();
  }

  void marcarComoLida(int index) {
    if (index < 0 || index >= notificacoes.length) {
      return;
    }

    notificacoes[index] = notificacoes[index].copyWith(lida: true);
    notifyListeners();
  }

  void marcarTodasComoLidas() {
    notificacoes = notificacoes
        .map((notificacao) => notificacao.copyWith(lida: true))
        .toList();

    notifyListeners();
  }

  void limparNotificacoes() {
    notificacoes = [];
    notifyListeners();
  }
}
