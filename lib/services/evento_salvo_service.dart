import 'api_service.dart';
import '../models/evento_salvo.dart';

class EventoSalvoService {
  final String baseUrl = ApiService.baseUrl;

  Future<List<EventoSalvo>> buscarEventosSalvos(int idUsuario) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Busca de eventos salvos ainda não implementada.');
  }

  Future<bool> salvarEvento(int idUsuario, int idEvento) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Salvar evento ainda não implementado.');
  }

  Future<bool> removerEvento(int idUsuario, int idEvento) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Remover evento ainda não implementado.');
  }
}