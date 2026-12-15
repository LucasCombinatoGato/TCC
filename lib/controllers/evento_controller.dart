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

  DateTime? _parseData(Evento evento) {
    if (evento.dataInicioDate != null) return evento.dataInicioDate;
    final raw = evento.data;
    if (raw == null || raw.trim().isEmpty) return null;
    final iso = DateTime.tryParse(raw.trim());
    if (iso != null) return iso;
    final partes = raw.trim().split('/');
    if (partes.length == 3) {
      final d = int.tryParse(partes[0]);
      final m = int.tryParse(partes[1]);
      final a = int.tryParse(partes[2]);
      if (d != null && m != null && a != null) return DateTime(a, m, d);
    }
    return null;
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
        final dataEvento = _parseData(evento);
        if (dataEvento == null) {
          dataValida = false;
        } else {
          if (dataInicio != null &&
              dataEvento.isBefore(
                DateTime(dataInicio!.year, dataInicio!.month, dataInicio!.day),
              )) {
            dataValida = false;
          }
          if (dataFim != null &&
              dataEvento.isAfter(
                DateTime(dataFim!.year, dataFim!.month, dataFim!.day, 23, 59, 59),
              )) {
            dataValida = false;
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
