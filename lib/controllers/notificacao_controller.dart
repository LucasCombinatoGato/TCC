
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

    final notificacao = notificacoes[index];

    notificacoes[index] = Notificacao(
      id: notificacao.id,
      titulo: notificacao.titulo,
      mensagem: notificacao.mensagem,
      data: notificacao.data,
      lida: true,
      idUsuario: notificacao.idUsuario,
      idEvento: notificacao.idEvento,
    );

    notifyListeners();
  }

  void marcarTodasComoLidas() {
    notificacoes = notificacoes.map((notificacao) {
      return Notificacao(
        id: notificacao.id,
        titulo: notificacao.titulo,
        mensagem: notificacao.mensagem,
        data: notificacao.data,
        lida: true,
        idUsuario: notificacao.idUsuario,
        idEvento: notificacao.idEvento,
      );
    }).toList();

    notifyListeners();
  }

  void limparNotificacoes() {
    notificacoes = [];
    notifyListeners();
  }
}
