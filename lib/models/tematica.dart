
class Tematica {
  final int? id;
  final String nome;
  final String? descricao;
  final String? imagem;

  Tematica({
    this.id,
    required this.nome,
    this.descricao,
    this.imagem,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'nome': nome,
      'descricao': descricao,
      'imagem': imagem,
    };
  }

  factory Tematica.fromJson(Map<String, dynamic> json) {
    return Tematica(
      id: json['id'],
      nome: json['nome'] ?? '',
      descricao: json['descricao'],
      imagem: json['imagem'],
    );
  }
}
