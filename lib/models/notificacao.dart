class Notificacao {
  final int? id;
  final int eventoId;
  final String eventoNome;
  final String mensagem;
  final String? dataCriacao;
  final bool lida;

  Notificacao({
    this.id,
    required this.eventoId,
    required this.eventoNome,
    required this.mensagem,
    this.dataCriacao,
    this.lida = false,
  });

  String get titulo => eventoNome.isNotEmpty ? eventoNome : 'Atualização de evento';

  String? get data {
    if (dataCriacao == null) return null;
    final dt = DateTime.tryParse(dataCriacao!);
    if (dt == null) return dataCriacao;
    final d = dt.day.toString().padLeft(2, '0');
    final m = dt.month.toString().padLeft(2, '0');
    final h = dt.hour.toString().padLeft(2, '0');
    final min = dt.minute.toString().padLeft(2, '0');
    return '$d/$m/${dt.year} $h:$min';
  }

  Notificacao copyWith({bool? lida}) {
    return Notificacao(
      id: id,
      eventoId: eventoId,
      eventoNome: eventoNome,
      mensagem: mensagem,
      dataCriacao: dataCriacao,
      lida: lida ?? this.lida,
    );
  }

  factory Notificacao.fromJson(Map<String, dynamic> json) {
    return Notificacao(
      id: (json['id'] as num?)?.toInt(),
      eventoId: (json['eventoId'] as num?)?.toInt() ?? 0,
      eventoNome: json['eventoNome']?.toString() ?? '',
      mensagem: json['mensagem']?.toString() ?? '',
      dataCriacao: json['dataCriacao']?.toString(),
      lida: json['lida'] ?? false,
    );
  }
}
