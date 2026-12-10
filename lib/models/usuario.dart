
class Usuario {
  final int? id;
  final String nome;
  final String email;
  final String? senha;
  final String? estado;
  final String? cidade;
  final String? bairro;

  Usuario({
    this.id,
    required this.nome,
    required this.email,
    this.senha,
    this.estado,
    this.cidade,
    this.bairro,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'nome': nome,
      'email': email,
      'senha': senha,
      'estado': estado,
      'cidade': cidade,
      'bairro': bairro,
    };
  }

  factory Usuario.fromJson(Map<String, dynamic> json) {
    return Usuario(
      id: json['id'],
      nome: json['nome'] ?? '',
      email: json['email'] ?? '',
      senha: json['senha'],
      estado: json['estado'],
      cidade: json['cidade'],
      bairro: json['bairro'],
    );
  }
}
