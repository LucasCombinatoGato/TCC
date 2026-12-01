
class Local {
  final int? id;
  final String nome;
  final String endereco;
  final String cidade;
  final String? estado;
  final String? bairro;
  final String? cep;

  Local({
    this.id,
    required this.nome,
    required this.endereco,
    required this.cidade,
    this.estado,
    this.bairro,
    this.cep,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'nome': nome,
      'endereco': endereco,
      'cidade': cidade,
      'estado': estado,
      'bairro': bairro,
      'cep': cep,
    };
  }

  factory Local.fromJson(Map<String, dynamic> json) {
    return Local(
      id: json['id'],
      nome: json['nome'] ?? '',
      endereco: json['endereco'] ?? '',
      cidade: json['cidade'] ?? '',
      estado: json['estado'],
      bairro: json['bairro'],
      cep: json['cep'],
    );
  }
}
