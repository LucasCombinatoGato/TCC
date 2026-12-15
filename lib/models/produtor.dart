import 'dados_contato.dart';
import 'identidade_visual.dart';
import 'local.dart';

class Produtor {
  final int? id;
  final String cnpj;
  final String nomeEmpresa;
  final String email;
  final Local? local;
  final DadosContato? dadosContato;
  final IdentidadeVisual? identidadeVisual;

  Produtor({
    this.id,
    this.cnpj = '',
    required this.nomeEmpresa,
    required this.email,
    this.local,
    this.dadosContato,
    this.identidadeVisual,
  });

  String get nome => nomeEmpresa;
  String? get telefone => dadosContato?.telefone;

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'cnpj': cnpj,
      'nomeEmpresa': nomeEmpresa,
      'email': email,
      'local': local?.toJson(),
      'dadosContato': dadosContato?.toJson(),
      'identidadeVisual': identidadeVisual?.toJson(),
    };
  }

  factory Produtor.fromJson(Map<String, dynamic> json) {
    return Produtor(
      id: (json['id'] as num?)?.toInt(),
      cnpj: json['cnpj']?.toString() ?? '',
      nomeEmpresa: (json['nomeEmpresa'] ?? json['nome'])?.toString() ?? '',
      email: json['email']?.toString() ?? '',
      local: json['local'] is Map<String, dynamic>
          ? Local.fromJson(json['local'] as Map<String, dynamic>)
          : null,
      dadosContato: json['dadosContato'] is Map<String, dynamic>
          ? DadosContato.fromJson(json['dadosContato'] as Map<String, dynamic>)
          : null,
      identidadeVisual: json['identidadeVisual'] is Map<String, dynamic>
          ? IdentidadeVisual.fromJson(
              json['identidadeVisual'] as Map<String, dynamic>,
            )
          : null,
    );
  }
}
