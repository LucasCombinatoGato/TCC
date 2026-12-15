import 'dados_contato.dart';
import 'identidade_visual.dart';
import 'local.dart';

class Ong {
  final int? id;
  final String cnpj;
  final String nome;
  final String? descricao;
  final String email;
  final Local? local;
  final DadosContato? dadosContato;
  final IdentidadeVisual? identidadeVisual;

  Ong({
    this.id,
    this.cnpj = '',
    required this.nome,
    required this.email,
    this.descricao,
    this.local,
    this.dadosContato,
    this.identidadeVisual,
  });

  String? get telefone => dadosContato?.telefone;

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'cnpj': cnpj,
      'nome': nome,
      'descricao': descricao,
      'email': email,
      'local': local?.toJson(),
      'dadosContato': dadosContato?.toJson(),
      'identidadeVisual': identidadeVisual?.toJson(),
    };
  }

  factory Ong.fromJson(Map<String, dynamic> json) {
    return Ong(
      id: (json['id'] as num?)?.toInt(),
      cnpj: json['cnpj']?.toString() ?? '',
      nome: json['nome']?.toString() ?? '',
      descricao: json['descricao']?.toString(),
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
