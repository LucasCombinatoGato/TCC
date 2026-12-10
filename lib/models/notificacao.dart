
class Notificacao {
  final int? id;
  final String titulo;
  final String mensagem;
  final String? data;
  final bool lida;
  final int? idUsuario;
  final int? idEvento;

  Notificacao({
    this.id,
    required this.titulo,
    required this.mensagem,
    this.data,
    this.lida = false,
    this.idUsuario,
    this.idEvento,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'titulo': titulo,
      'mensagem': mensagem,
      'data': data,
      'lida': lida,
      'idUsuario': idUsuario,
      'idEvento': idEvento,
    };
  }

  factory Notificacao.fromJson(Map<String, dynamic> json) {
    return Notificacao(
      id: json['id'],
      titulo: json['titulo'] ?? '',
      mensagem: json['mensagem'] ?? '',
      data: json['data'],
      lida: json['lida'] ?? false,
      idUsuario: json['idUsuario'],
      idEvento: json['idEvento'],
    );
  }
}
