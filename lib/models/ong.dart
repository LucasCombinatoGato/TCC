
class Ong {
  final int? id;
  final String nome;
  final String email;
  final String? descricao;
  final String? telefone;

  Ong({
    this.id,
    required this.nome,
    required this.email,
    this.descricao,
    this.telefone,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'nome': nome,
      'email': email,
      'descricao': descricao,
      'telefone': telefone,
    };
  }

  factory Ong.fromJson(Map<String, dynamic> json) {
    return Ong(
      id: json['id'],
      nome: json['nome'] ?? '',
      email: json['email'] ?? '',
      descricao: json['descricao'],
      telefone: json['telefone'],
    );
  }
}
