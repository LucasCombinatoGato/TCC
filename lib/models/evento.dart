import 'dados_contato.dart';
import 'identidade_visual.dart';
import 'informacoes_dia.dart';
import 'local.dart';
import 'tematica.dart';
import 'tipo_ingresso.dart';

class Evento {
  final int? id;
  final String nome;
  final String descricao;
  final String? dataInicio;
  final String? dataFim;
  final String? classificacaoIndicativa;
  final bool estacionamento;
  final double valorEstacionamento;
  final String? imagemCapaUrl;
  final String tipoAmbito;
  final String status;
  final Tematica? tematica;
  final Local? local;
  final int? organizadorId;
  final String? organizadorNome;
  final String? organizadorTipo;
  final DadosContato? organizadorContato;
  final IdentidadeVisual? identidadeVisual;
  final List<InformacoesDia> informacoesDias;
  final List<TipoIngresso> tiposIngresso;
  final bool gratuito;
  final bool priorizado;
  final bool salvoPeloUsuario;

  Evento({
    this.id,
    required this.nome,
    required this.descricao,
    this.dataInicio,
    this.dataFim,
    this.classificacaoIndicativa,
    this.estacionamento = false,
    this.valorEstacionamento = 0.0,
    this.imagemCapaUrl,
    this.tipoAmbito = 'EVENTO',
    this.status = 'PUBLICADO',
    this.tematica,
    this.local,
    this.organizadorId,
    this.organizadorNome,
    this.organizadorTipo,
    this.organizadorContato,
    this.identidadeVisual,
    this.informacoesDias = const [],
    this.tiposIngresso = const [],
    this.gratuito = true,
    this.priorizado = false,
    this.salvoPeloUsuario = false,
  });

  int? get idTematica => tematica?.id;
  String? get cidade => local?.cidade;
  String? get estado => local?.uf;
  String? get imagem => imagemCapaUrl;

  DateTime? get dataInicioDate =>
      dataInicio != null ? DateTime.tryParse(dataInicio!) : null;

  DateTime? get dataFimDate =>
      dataFim != null ? DateTime.tryParse(dataFim!) : null;

  String? get data {
    final dt = dataInicioDate;
    if (dt == null) return null;
    final d = dt.day.toString().padLeft(2, '0');
    final m = dt.month.toString().padLeft(2, '0');
    return '$d/$m/${dt.year}';
  }

  String? get horario {
    final dt = dataInicioDate;
    if (dt == null) return null;
    final h = dt.hour.toString().padLeft(2, '0');
    final min = dt.minute.toString().padLeft(2, '0');
    return '$h:$min';
  }

  Evento copyWith({bool? salvoPeloUsuario}) {
    return Evento(
      id: id,
      nome: nome,
      descricao: descricao,
      dataInicio: dataInicio,
      dataFim: dataFim,
      classificacaoIndicativa: classificacaoIndicativa,
      estacionamento: estacionamento,
      valorEstacionamento: valorEstacionamento,
      imagemCapaUrl: imagemCapaUrl,
      tipoAmbito: tipoAmbito,
      status: status,
      tematica: tematica,
      local: local,
      organizadorId: organizadorId,
      organizadorNome: organizadorNome,
      organizadorTipo: organizadorTipo,
      organizadorContato: organizadorContato,
      identidadeVisual: identidadeVisual,
      informacoesDias: informacoesDias,
      tiposIngresso: tiposIngresso,
      gratuito: gratuito,
      priorizado: priorizado,
      salvoPeloUsuario: salvoPeloUsuario ?? this.salvoPeloUsuario,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'nome': nome,
      'descricao': descricao,
      'dataInicio': dataInicio,
      'dataFim': dataFim,
      'classificacaoIndicativa': classificacaoIndicativa,
      'estacionamento': estacionamento,
      'valorEstacionamento': valorEstacionamento,
      'imagemCapaUrl': imagemCapaUrl,
      'tipoAmbito': tipoAmbito,
      'status': status,
      'tematica': tematica?.toJson(),
      'local': local?.toJson(),
      'organizadorId': organizadorId,
      'organizadorNome': organizadorNome,
      'organizadorTipo': organizadorTipo,
      'organizadorContato': organizadorContato?.toJson(),
      'identidadeVisual': identidadeVisual?.toJson(),
      'informacoesDias': informacoesDias.map((d) => d.toJson()).toList(),
      'tiposIngresso': tiposIngresso.map((t) => t.toJson()).toList(),
      'gratuito': gratuito,
      'priorizado': priorizado,
      'salvoPeloUsuario': salvoPeloUsuario,
    };
  }

  factory Evento.fromJson(Map<String, dynamic> json) {
    final diasRaw = json['informacoesDias'] as List<dynamic>? ?? [];
    final ingressosRaw = json['tiposIngresso'] as List<dynamic>? ?? [];
    return Evento(
      id: (json['id'] as num?)?.toInt(),
      nome: json['nome']?.toString() ?? '',
      descricao: json['descricao']?.toString() ?? '',
      dataInicio: json['dataInicio']?.toString(),
      dataFim: json['dataFim']?.toString(),
      classificacaoIndicativa: json['classificacaoIndicativa']?.toString(),
      estacionamento: json['estacionamento'] ?? false,
      valorEstacionamento:
          (json['valorEstacionamento'] as num?)?.toDouble() ?? 0.0,
      imagemCapaUrl: json['imagemCapaUrl']?.toString(),
      tipoAmbito: json['tipoAmbito']?.toString() ?? 'EVENTO',
      status: json['status']?.toString() ?? 'PUBLICADO',
      tematica: json['tematica'] is Map<String, dynamic>
          ? Tematica.fromJson(json['tematica'] as Map<String, dynamic>)
          : null,
      local: json['local'] is Map<String, dynamic>
          ? Local.fromJson(json['local'] as Map<String, dynamic>)
          : null,
      organizadorId: (json['organizadorId'] as num?)?.toInt(),
      organizadorNome: json['organizadorNome']?.toString(),
      organizadorTipo: json['organizadorTipo']?.toString(),
      organizadorContato: json['organizadorContato'] is Map<String, dynamic>
          ? DadosContato.fromJson(
              json['organizadorContato'] as Map<String, dynamic>,
            )
          : null,
      identidadeVisual: json['identidadeVisual'] is Map<String, dynamic>
          ? IdentidadeVisual.fromJson(
              json['identidadeVisual'] as Map<String, dynamic>,
            )
          : null,
      informacoesDias: diasRaw
          .whereType<Map<String, dynamic>>()
          .map(InformacoesDia.fromJson)
          .toList(),
      tiposIngresso: ingressosRaw
          .whereType<Map<String, dynamic>>()
          .map(TipoIngresso.fromJson)
          .toList(),
      gratuito: json['gratuito'] ?? true,
      priorizado: json['priorizado'] ?? false,
      salvoPeloUsuario: json['salvoPeloUsuario'] ?? false,
    );
  }
}
