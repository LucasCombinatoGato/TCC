class Local {
  final int? id;
  final String? cep;
  final String? tipoLogradouro;
  final String? logradouro;
  final String? bairro;
  final String? cidade;
  final String? uf;
  final String? numero;
  final String? complemento;

  Local({
    this.id,
    this.cep,
    this.tipoLogradouro,
    this.logradouro,
    this.bairro,
    this.cidade,
    this.uf,
    this.numero,
    this.complemento,
  });

  String? get estado => uf;

  String get enderecoFormatado {
    final partes = <String>[];
    final rua = [tipoLogradouro, logradouro]
        .where((s) => s != null && s.trim().isNotEmpty)
        .join(' ')
        .trim();
    if (rua.isNotEmpty) {
      partes.add(numero != null && numero!.trim().isNotEmpty ? '$rua, $numero' : rua);
    }
    if (bairro != null && bairro!.trim().isNotEmpty) {
      partes.add(bairro!.trim());
    }
    final cidUf = [cidade, uf]
        .where((s) => s != null && s.trim().isNotEmpty)
        .join(' - ')
        .trim();
    if (cidUf.isNotEmpty) {
      partes.add(cidUf);
    }
    return partes.isEmpty ? 'Local a confirmar' : partes.join(' • ');
  }

  Map<String, dynamic> toJson() {
    return {
      if (id != null) 'id': id,
      'cep': cep,
      'tipoLogradouro': tipoLogradouro,
      'logradouro': logradouro,
      'bairro': bairro,
      'cidade': cidade,
      'uf': uf,
      'numero': numero,
      'complemento': complemento,
    };
  }

  factory Local.fromJson(Map<String, dynamic> json) {
    return Local(
      id: (json['id'] as num?)?.toInt(),
      cep: json['cep']?.toString(),
      tipoLogradouro: json['tipoLogradouro']?.toString(),
      logradouro: json['logradouro']?.toString(),
      bairro: json['bairro']?.toString(),
      cidade: json['cidade']?.toString() ?? '',
      uf: (json['uf'] ?? json['estado'])?.toString(),
      numero: json['numero']?.toString(),
      complemento: json['complemento']?.toString(),
    );
  }
}
