class Tematica {
  final int? id;
  final String nome;
  final String? descricao;
  final String? corHex;

  Tematica({
    this.id,
    required this.nome,
    this.descricao,
    this.corHex,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'nome': nome,
      'descricao': descricao,
      'corHex': corHex,
    };
  }

  factory Tematica.fromJson(Map<String, dynamic> json) {
    return Tematica(
      id: (json['id'] as num?)?.toInt(),
      nome: json['nome']?.toString() ?? '',
      descricao: json['descricao']?.toString(),
      corHex: json['corHex']?.toString(),
    );
  }
}
