import 'evento.dart';

class EventoSalvo {
  final int? id;
  final String? dataSalvamento;
  final Evento evento;

  EventoSalvo({
    this.id,
    this.dataSalvamento,
    required this.evento,
  });

  factory EventoSalvo.fromJson(Map<String, dynamic> json) {
    return EventoSalvo(
      id: (json['id'] as num?)?.toInt(),
      dataSalvamento: json['dataSalvamento']?.toString(),
      evento: Evento.fromJson(
        (json['evento'] as Map<String, dynamic>?) ?? <String, dynamic>{},
      ),
    );
  }
}
