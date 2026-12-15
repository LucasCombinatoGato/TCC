import 'package:http/http.dart' as http;
import '../models/notificacao.dart';
import 'api_service.dart';

class NotificacaoService {
  Future<List<Notificacao>> buscarNotificacoes(String token) async {
    final response = await http.get(
      Uri.parse('${ApiService.url}/notificacoes'),
      headers: ApiService.headers(token: token),
    );
    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'Erro ao carregar notificações.',
    ) as List<dynamic>;
    return data
        .whereType<Map<String, dynamic>>()
        .map(Notificacao.fromJson)
        .toList();
  }

  Future<Notificacao> marcarComoLida(String token, int idNotificacao) async {
    final response = await http.patch(
      Uri.parse('${ApiService.url}/notificacoes/$idNotificacao/lida'),
      headers: ApiService.headers(token: token),
    );
    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'Erro ao atualizar notificação.',
    ) as Map<String, dynamic>;
    return Notificacao.fromJson(data);
  }

  Future<void> marcarTodasComoLidas(String token) async {
    final response = await http.patch(
      Uri.parse('${ApiService.url}/notificacoes/ler-todas'),
      headers: ApiService.headers(token: token),
    );
    ApiService.decodeResponse(
      response,
      fallbackError: 'Erro ao marcar notificações como lidas.',
    );
  }
}
