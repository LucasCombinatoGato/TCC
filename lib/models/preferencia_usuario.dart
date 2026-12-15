class PreferenciaUsuario {
  final int? id;
  final String usuarioCpf;
  final int tematicaId;

  PreferenciaUsuario({
    this.id,
    required this.usuarioCpf,
    required this.tematicaId,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'usuarioCpf': usuarioCpf,
      'tematicaId': tematicaId,
    };
  }

  factory PreferenciaUsuario.fromJson(Map<String, dynamic> json) {
    return PreferenciaUsuario(
      id: (json['id'] as num?)?.toInt(),
      usuarioCpf: json['usuarioCpf']?.toString() ?? '',
      tematicaId: (json['tematicaId'] as num?)?.toInt() ?? 0,
    );
  }
}
