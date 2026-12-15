class DadosContato {
  final int? id;
  final String? email;
  final String? telefone;
  final String? redesSociais;
  final String? site;

  DadosContato({
    this.id,
    this.email,
    this.telefone,
    this.redesSociais,
    this.site,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'email': email,
      'telefone': telefone,
      'redesSociais': redesSociais,
      'site': site,
    };
  }

  factory DadosContato.fromJson(Map<String, dynamic> json) {
    return DadosContato(
      id: (json['id'] as num?)?.toInt(),
      email: json['email']?.toString(),
      telefone: json['telefone']?.toString(),
      redesSociais: json['redesSociais']?.toString(),
      site: json['site']?.toString(),
    );
  }
}
