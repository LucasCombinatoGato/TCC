class InformacoesDia {
  final int? id;
  final String data;
  final String horaInicio;
  final String? horaIntervalo;
  final String horaFinal;

  InformacoesDia({
    this.id,
    required this.data,
    required this.horaInicio,
    this.horaIntervalo,
    required this.horaFinal,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'data': data,
      'horaInicio': horaInicio,
      'horaIntervalo': horaIntervalo,
      'horaFinal': horaFinal,
    };
  }

  factory InformacoesDia.fromJson(Map<String, dynamic> json) {
    return InformacoesDia(
      id: (json['id'] as num?)?.toInt(),
      data: json['data']?.toString() ?? '',
      horaInicio: json['horaInicio']?.toString() ?? '',
      horaIntervalo: json['horaIntervalo']?.toString(),
      horaFinal: json['horaFinal']?.toString() ?? '',
    );
  }
}
