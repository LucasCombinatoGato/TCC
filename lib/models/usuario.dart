import 'local.dart';
import 'tematica.dart';

class Usuario {
  final String cpf;
  final String nome;
  final String email;
  final Local? local;
  final List<Tematica> preferencias;

  Usuario({
    required this.cpf,
    required this.nome,
    required this.email,
    this.local,
    this.preferencias = const [],
  });

  String? get estado => local?.uf;
  String? get cidade => local?.cidade;
  String? get bairro => local?.bairro;

  Map<String, dynamic> toJson() {
    return {
      'cpf': cpf,
      'nome': nome,
      'email': email,
      'local': local?.toJson(),
      'preferencias': preferencias.map((p) => p.toJson()).toList(),
    };
  }

  factory Usuario.fromJson(Map<String, dynamic> json) {
    final rawPrefs = json['preferencias'] as List<dynamic>? ?? [];
    return Usuario(
      cpf: json['cpf']?.toString() ?? '',
      nome: json['nome']?.toString() ?? '',
      email: json['email']?.toString() ?? '',
      local: json['local'] is Map<String, dynamic>
          ? Local.fromJson(json['local'] as Map<String, dynamic>)
          : null,
      preferencias: rawPrefs
          .whereType<Map<String, dynamic>>()
          .map(Tematica.fromJson)
          .toList(),
    );
  }
}
