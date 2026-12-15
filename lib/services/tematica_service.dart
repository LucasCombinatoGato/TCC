import 'package:http/http.dart' as http;
import '../models/tematica.dart';
import 'api_service.dart';

class TematicaService {
  Future<List<Tematica>> buscarTematicas() async {
    final response = await http.get(
      Uri.parse('${ApiService.url}/tematicas'),
      headers: ApiService.headers(),
    );
    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'Erro ao carregar temáticas.',
    ) as List<dynamic>;
    return data
        .whereType<Map<String, dynamic>>()
        .map(Tematica.fromJson)
        .toList();
  }

  Future<Tematica> buscarTematicaPorId(int id) async {
    final response = await http.get(
      Uri.parse('${ApiService.url}/tematicas/$id'),
      headers: ApiService.headers(),
    );
    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'Temática não encontrada.',
    ) as Map<String, dynamic>;
    return Tematica.fromJson(data);
  }
}
