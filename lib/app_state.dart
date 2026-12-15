import 'package:flutter/material.dart';

import 'models/evento.dart';
import 'models/local.dart';
import 'models/notificacao.dart';
import 'models/ong.dart';
import 'models/tematica.dart';
import 'models/usuario.dart';
import 'services/auth_service.dart';
import 'services/evento_salvo_service.dart';
import 'services/evento_service.dart';
import 'services/notificacao_service.dart';
import 'services/ong_service.dart';
import 'services/tematica_service.dart';
import 'services/usuario_service.dart';

class AppState extends ChangeNotifier {
  AppState._();

  static final AppState instance = AppState._();

  final AuthService _authService = AuthService();
  final EventoService _eventoService = EventoService();
  final TematicaService _tematicaService = TematicaService();
  final OngService _ongService = OngService();
  final UsuarioService _usuarioService = UsuarioService();
  final EventoSalvoService _eventoSalvoService = EventoSalvoService();
  final NotificacaoService _notificacaoService = NotificacaoService();

  String? token;
  Usuario? usuarioLogado;
  List<Tematica> tematicas = [];
  List<Ong> ongs = [];
  List<int> preferencias = [];
  Set<int> eventosSalvos = {};
  List<Evento> eventos = [];
  List<Evento> eventosSalvosLista = [];
  List<Notificacao> notificacoes = [];

  bool carregando = false;
  String? erro;

  bool get autenticado => token != null && token!.isNotEmpty;

  Future<bool> login(String email, String senha) async {
    carregando = true;
    erro = null;
    notifyListeners();

    try {
      final session = await _authService.login(email, senha);
      token = session.token;
      usuarioLogado = Usuario(
        cpf: session.id,
        nome: session.nome,
        email: session.email,
      );
      await carregarDadosIniciais();
      return true;
    } catch (e) {
      erro = e.toString();
      return false;
    } finally {
      carregando = false;
      notifyListeners();
    }
  }

  Future<bool> cadastrar({
    required String cpf,
    required String nome,
    required String email,
    required String senha,
    required String estado,
    required String cidade,
    required String bairro,
    List<int>? tematicasPreferidasIds,
  }) async {
    carregando = true;
    erro = null;
    notifyListeners();

    try {
      final session = await _authService.cadastro(
        cpf: cpf,
        nome: nome,
        email: email,
        senha: senha,
        estado: estado,
        cidade: cidade,
        bairro: bairro,
        tematicasPreferidasIds: tematicasPreferidasIds,
      );
      token = session.token;
      usuarioLogado = Usuario(
        cpf: session.id,
        nome: session.nome,
        email: session.email,
        local: Local(uf: estado, cidade: cidade, bairro: bairro),
      );
      await carregarDadosIniciais();
      return true;
    } catch (e) {
      erro = e.toString();
      return false;
    } finally {
      carregando = false;
      notifyListeners();
    }
  }

  Future<void> carregarDadosIniciais() async {
    await Future.wait([
      carregarTematicas(),
      carregarEventos(),
      carregarOngs(),
      if (autenticado) carregarPerfil(),
      if (autenticado) carregarEventosSalvos(),
      if (autenticado) carregarNotificacoes(),
    ]);
  }

  Future<void> carregarTematicas() async {
    try {
      tematicas = await _tematicaService.buscarTematicas();
      notifyListeners();
    } catch (_) {}
  }

  Future<void> carregarOngs() async {
    try {
      ongs = await _ongService.listarTodas();
      notifyListeners();
    } catch (_) {}
  }

  Future<void> carregarEventos({
    String? pesquisa,
    int? tematicaId,
    String? cidade,
    bool? gratuito,
    String? tipoAmbito,
    DateTime? dataInicio,
    DateTime? dataFim,
  }) async {
    try {
      eventos = await _eventoService.buscarEventos(
        pesquisa: pesquisa,
        tematicaId: tematicaId,
        cidade: cidade,
        gratuito: gratuito,
        tipoAmbito: tipoAmbito,
        dataInicio: dataInicio,
        dataFim: dataFim,
        token: token,
      );
      for (final e in eventos) {
        if (e.id != null && e.salvoPeloUsuario) {
          eventosSalvos.add(e.id!);
        }
      }
      notifyListeners();
    } catch (e) {
      erro = e.toString();
      notifyListeners();
    }
  }

  Future<void> carregarPerfil() async {
    if (!autenticado) return;
    try {
      final perfil = await _usuarioService.buscarPerfil(token!);
      usuarioLogado = perfil;
      preferencias = perfil.preferencias
          .map((t) => t.id)
          .whereType<int>()
          .toList();
      notifyListeners();
    } catch (_) {}
  }

  Future<void> carregarEventosSalvos() async {
    if (!autenticado) return;
    try {
      final salvos = await _eventoSalvoService.buscarEventosSalvos(token!);
      eventosSalvosLista = salvos.map((s) => s.evento).toList();
      eventosSalvos = eventosSalvosLista
          .map((e) => e.id)
          .whereType<int>()
          .toSet();
      notifyListeners();
    } catch (_) {}
  }

  Future<void> carregarNotificacoes() async {
    if (!autenticado) return;
    try {
      notificacoes = await _notificacaoService.buscarNotificacoes(token!);
      notifyListeners();
    } catch (_) {}
  }

  Future<void> salvarPreferencias(List<int> tematicasIds) async {
    if (!autenticado) return;
    final atualizado = await _usuarioService.atualizarPreferencias(
      token!,
      tematicasIds,
    );
    usuarioLogado = atualizado;
    preferencias = atualizado.preferencias
        .map((t) => t.id)
        .whereType<int>()
        .toList();
    await carregarEventos();
    notifyListeners();
  }

  void alternarPreferencia(int idTematica) {
    if (preferencias.contains(idTematica)) {
      preferencias.remove(idTematica);
    } else {
      preferencias.add(idTematica);
    }
    notifyListeners();
    if (autenticado) {
      salvarPreferencias(List<int>.from(preferencias));
    }
  }

  Future<void> alternarEventoSalvo(int idEvento) async {
    if (!autenticado) return;
    final estavaSalvo = eventosSalvos.contains(idEvento);
    if (estavaSalvo) {
      await _eventoSalvoService.removerEvento(token!, idEvento);
      eventosSalvos.remove(idEvento);
      eventosSalvosLista.removeWhere((e) => e.id == idEvento);
    } else {
      final salvo = await _eventoSalvoService.salvarEvento(token!, idEvento);
      eventosSalvos.add(idEvento);
      if (!eventosSalvosLista.any((e) => e.id == idEvento)) {
        eventosSalvosLista.insert(0, salvo.evento);
      }
    }
    eventos = eventos
        .map((e) => e.id == idEvento
            ? e.copyWith(salvoPeloUsuario: !estavaSalvo)
            : e)
        .toList();
    notifyListeners();
  }

  bool eventoEstaSalvo(int idEvento) => eventosSalvos.contains(idEvento);

  void atualizarUsuarioLocal(
    String nome,
    String email, {
    String? estado,
    String? cidade,
    String? bairro,
  }) {
    if (usuarioLogado == null) return;
    usuarioLogado = Usuario(
      cpf: usuarioLogado!.cpf,
      nome: nome.trim(),
      email: email.trim(),
      local: Local(
        id: usuarioLogado!.local?.id,
        cep: usuarioLogado!.local?.cep,
        tipoLogradouro: usuarioLogado!.local?.tipoLogradouro,
        logradouro: usuarioLogado!.local?.logradouro,
        numero: usuarioLogado!.local?.numero,
        complemento: usuarioLogado!.local?.complemento,
        uf: estado ?? usuarioLogado!.estado,
        cidade: cidade ?? usuarioLogado!.cidade,
        bairro: bairro ?? usuarioLogado!.bairro,
      ),
      preferencias: usuarioLogado!.preferencias,
    );
    notifyListeners();
  }

  Future<void> marcarNotificacaoComoLida(int index) async {
    if (index < 0 || index >= notificacoes.length) return;
    final notificacao = notificacoes[index];
    if (autenticado && notificacao.id != null) {
      try {
        final atualizada = await _notificacaoService.marcarComoLida(
          token!,
          notificacao.id!,
        );
        notificacoes[index] = atualizada;
      } catch (_) {
        notificacoes[index] = notificacao.copyWith(lida: true);
      }
    } else {
      notificacoes[index] = notificacao.copyWith(lida: true);
    }
    notifyListeners();
  }

  Future<void> marcarTodasNotificacoesComoLidas() async {
    if (autenticado) {
      try {
        await _notificacaoService.marcarTodasComoLidas(token!);
      } catch (_) {}
    }
    notificacoes = notificacoes.map((n) => n.copyWith(lida: true)).toList();
    notifyListeners();
  }

  void logout() {
    token = null;
    usuarioLogado = null;
    preferencias.clear();
    eventosSalvos.clear();
    eventosSalvosLista = [];
    notificacoes = [];
    erro = null;
    notifyListeners();
  }
}
