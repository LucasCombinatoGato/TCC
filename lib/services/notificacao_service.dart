import 'api_service.dart';
import '../models/notificacao.dart';

class NotificacaoService {
  final String baseUrl = ApiService.baseUrl;

  Future<List<Notificacao>> buscarNotificacoes(int idUsuario) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Busca de notificações ainda não implementada.');
  }

  Future<bool> marcarComoLida(int idNotificacao) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Atualização de notificação ainda não implementada.');
  }

  Future<bool> marcarTodasComoLidas(int idUsuario) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Atualização das notificações ainda não implementada.');
  }
}