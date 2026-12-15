class IdentidadeVisual {
  final int? id;
  final String? logo;
  final String? corPrincipal;
  final String? corSecundaria;
  final String? corDestaque;
  final bool usarIdentidadePadrao;

  IdentidadeVisual({
    this.id,
    this.logo,
    this.corPrincipal,
    this.corSecundaria,
    this.corDestaque,
    this.usarIdentidadePadrao = true,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'logo': logo,
      'corPrincipal': corPrincipal,
      'corSecundaria': corSecundaria,
      'corDestaque': corDestaque,
      'usarIdentidadePadrao': usarIdentidadePadrao,
    };
  }

  factory IdentidadeVisual.fromJson(Map<String, dynamic> json) {
    return IdentidadeVisual(
      id: (json['id'] as num?)?.toInt(),
      logo: json['logo']?.toString(),
      corPrincipal: json['corPrincipal']?.toString(),
      corSecundaria: json['corSecundaria']?.toString(),
      corDestaque: json['corDestaque']?.toString(),
      usarIdentidadePadrao: json['usarIdentidadePadrao'] ?? true,
    );
  }
}
