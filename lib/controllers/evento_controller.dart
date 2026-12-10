
import 'package:flutter/material.dart';
import '../models/evento.dart';

class EventoController extends ChangeNotifier {
  List<Evento> eventos = [];
  List<Evento> eventosFiltrados = [];

  String pesquisa = '';
  String cidade = '';
  DateTime? dataInicio;
  DateTime? dataFim;

  void carregarEventos(List<Evento> lista) {
    eventos = lista;
    aplicarFiltros();
  }

  void pesquisar(String texto) {
    pesquisa = texto;
    aplicarFiltros();
  }

  void filtrarCidade(String texto) {
    cidade = texto;
    aplicarFiltros();
  }

  void filtrarDatas(DateTime? inicio, DateTime? fim) {
    dataInicio = inicio;
    dataFim = fim;
    aplicarFiltros();
  }

  void aplicarFiltros() {
    eventosFiltrados = eventos.where((evento) {
      final nomeEvento = evento.nome.toLowerCase();
      final cidadeEvento = (evento.cidade ?? '').toLowerCase();

      final pesquisaValida = pesquisa.isEmpty ||
          nomeEvento.contains(pesquisa.toLowerCase()) ||
          cidadeEvento.contains(pesquisa.toLowerCase());

      final cidadeValida = cidade.isEmpty ||
          cidadeEvento.contains(cidade.toLowerCase());

      bool dataValida = true;

      if (dataInicio != null || dataFim != null) {
        if (evento.data == null || evento.data!.isEmpty) {
          dataValida = false;
        } else {
          final dataEvento = DateTime.tryParse(evento.data!);

          if (dataEvento == null) {
            dataValida = false;
          } else {
            if (dataInicio != null &&
                dataEvento.isBefore(
                  DateTime(
                    dataInicio!.year,
                    dataInicio!.month,
                    dataInicio!.day,
                  ),
                )) {
              dataValida = false;
            }

            if (dataFim != null &&
                dataEvento.isAfter(
                  DateTime(
                    dataFim!.year,
                    dataFim!.month,
                    dataFim!.day,
                    23,
                    59,
                    59,
                  ),
                )) {
              dataValida = false;
            }
          }
        }
      }

      return pesquisaValida && cidadeValida && dataValida;
    }).toList();

    notifyListeners();
  }

  void limparFiltros() {
    pesquisa = '';
    cidade = '';
    dataInicio = null;
    dataFim = null;

    eventosFiltrados = eventos;
    notifyListeners();
  }

  void limparPesquisa() {
    pesquisa = '';
    aplicarFiltros();
  }
}
