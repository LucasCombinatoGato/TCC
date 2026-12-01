import 'api_service.dart';
import '../models/evento.dart';

class EventoService {
  final String baseUrl = ApiService.baseUrl;

  Future<List<Evento>> buscarEventos() async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Busca de eventos ainda não implementada.');
  }

  Future<Evento> buscarEventoPorId(int id) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Busca de evento por ID ainda não implementada.');
  }

  Future<List<Evento>> pesquisarEventos(String pesquisa) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Pesquisa de eventos ainda não implementada.');
  }
}