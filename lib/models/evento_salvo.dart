
class EventoSalvo {
  final int? id;
  final int idUsuario;
  final int idEvento;
  final String? dataSalvamento;

  EventoSalvo({
    this.id,
    required this.idUsuario,
    required this.idEvento,
    this.dataSalvamento,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'idUsuario': idUsuario,
      'idEvento': idEvento,
      'dataSalvamento': dataSalvamento,
    };
  }

  factory EventoSalvo.fromJson(Map<String, dynamic> json) {
    return EventoSalvo(
      id: json['id'],
      idUsuario: json['idUsuario'] ?? 0,
      idEvento: json['idEvento'] ?? 0,
      dataSalvamento: json['dataSalvamento'],
    );
  }
}
