import 'package:http/http.dart' as http;
import '../models/ong.dart';
import 'api_service.dart';

class OngService {
  Future<List<Ong>> listarTodas() async {
    final response = await http.get(
      Uri.parse('${ApiService.url}/ongs'),
      headers: ApiService.headers(),
    );
    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'Erro ao carregar ONGs.',
    ) as List<dynamic>;
    return data
        .whereType<Map<String, dynamic>>()
        .map(Ong.fromJson)
        .toList();
  }

  Future<Ong> buscarPorId(int id) async {
    final response = await http.get(
      Uri.parse('${ApiService.url}/ongs/$id'),
      headers: ApiService.headers(),
    );
    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'ONG não encontrada.',
    ) as Map<String, dynamic>;
    return Ong.fromJson(data);
  }
}
