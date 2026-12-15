import 'package:http/http.dart' as http;
import '../models/evento_salvo.dart';
import 'api_service.dart';

class EventoSalvoService {
  Future<List<EventoSalvo>> buscarEventosSalvos(String token) async {
    final response = await http.get(
      Uri.parse('${ApiService.url}/usuarios/me/eventos-salvos'),
      headers: ApiService.headers(token: token),
    );
    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'Erro ao carregar eventos salvos.',
    ) as List<dynamic>;
    return data
        .whereType<Map<String, dynamic>>()
        .map(EventoSalvo.fromJson)
        .toList();
  }

  Future<EventoSalvo> salvarEvento(String token, int idEvento) async {
    final response = await http.post(
      Uri.parse('${ApiService.url}/usuarios/me/eventos-salvos/$idEvento'),
      headers: ApiService.headers(token: token),
    );
    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'Erro ao salvar evento.',
    ) as Map<String, dynamic>;
    return EventoSalvo.fromJson(data);
  }

  Future<void> removerEvento(String token, int idEvento) async {
    final response = await http.delete(
      Uri.parse('${ApiService.url}/usuarios/me/eventos-salvos/$idEvento'),
      headers: ApiService.headers(token: token),
    );
    ApiService.decodeResponse(
      response,
      fallbackError: 'Erro ao remover evento dos salvos.',
    );
  }
}
