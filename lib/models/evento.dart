
class Evento {
  final int? id;
  final String nome;
  final String descricao;
  final String? imagem;
  final String? data;
  final String? horario;
  final int? idTematica;
  final int? idLocal;
  final int? idProdutor;
  final int? idOng;
  final String? cidade;
  final String? estado;

  Evento({
    this.id,
    required this.nome,
    required this.descricao,
    this.imagem,
    this.data,
    this.horario,
    this.idTematica,
    this.idLocal,
    this.idProdutor,
    this.idOng,
    this.cidade,
    this.estado,
  });

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'nome': nome,
      'descricao': descricao,
      'imagem': imagem,
      'data': data,
      'horario': horario,
      'idTematica': idTematica,
      'idLocal': idLocal,
      'idProdutor': idProdutor,
      'idOng': idOng,
      'cidade': cidade,
      'estado': estado,
    };
  }

  factory Evento.fromJson(Map<String, dynamic> json) {
    return Evento(
      id: json['id'],
      nome: json['nome'] ?? '',
      descricao: json['descricao'] ?? '',
      imagem: json['imagem'],
      data: json['data'],
      horario: json['horario'],
      idTematica: json['idTematica'],
      idLocal: json['idLocal'],
      idProdutor: json['idProdutor'],
      idOng: json['idOng'],
      cidade: json['cidade'],
      estado: json['estado'],
    );
  }
}
