class TipoIngresso {
  final int? id;
  final String nome;
  final String? descricao;
  final double valor;
  final int? quantidadeDisponivel;
  final String? beneficios;
  final String? linkCompra;

  TipoIngresso({
    this.id,
    required this.nome,
    this.descricao,
    required this.valor,
    this.quantidadeDisponivel,
    this.beneficios,
    this.linkCompra,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'nome': nome,
      'descricao': descricao,
      'valor': valor,
      'quantidadeDisponivel': quantidadeDisponivel,
      'beneficios': beneficios,
      'linkCompra': linkCompra,
    };
  }

  factory TipoIngresso.fromJson(Map<String, dynamic> json) {
    return TipoIngresso(
      id: (json['id'] as num?)?.toInt(),
      nome: json['nome']?.toString() ?? '',
      descricao: json['descricao']?.toString(),
      valor: (json['valor'] as num?)?.toDouble() ?? 0.0,
      quantidadeDisponivel: (json['quantidadeDisponivel'] as num?)?.toInt(),
      beneficios: json['beneficios']?.toString(),
      linkCompra: json['linkCompra']?.toString(),
    );
  }
}
