import 'api_service.dart';
import '../models/tematica.dart';

class TematicaService {
  final String baseUrl = ApiService.baseUrl;

  Future<List<Tematica>> buscarTematicas() async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Busca de temáticas ainda não implementada.');
  }

  Future<Tematica> buscarTematicaPorId(int id) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Busca de temática por ID ainda não implementada.');
  }
}