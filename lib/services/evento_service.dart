import 'package:http/http.dart' as http;
import '../models/evento.dart';
import 'api_service.dart';

class EventoService {
  Future<List<Evento>> buscarEventos({
    String? pesquisa,
    int? tematicaId,
    String? cidade,
    String? uf,
    bool? gratuito,
    String? tipoAmbito,
    int? ongId,
    int? produtorId,
    DateTime? dataInicio,
    DateTime? dataFim,
    String? token,
  }) async {
    final query = <String, String>{};
    if (pesquisa != null && pesquisa.trim().isNotEmpty) {
      query['q'] = pesquisa.trim();
    }
    if (tematicaId != null) {
      query['tematicaId'] = tematicaId.toString();
    }
    if (cidade != null && cidade.trim().isNotEmpty) {
      query['cidade'] = cidade.trim();
    }
    if (uf != null && uf.trim().isNotEmpty) {
      query['uf'] = uf.trim().toUpperCase();
    }
    if (gratuito != null) {
      query['gratuito'] = gratuito.toString();
    }
    if (tipoAmbito != null && tipoAmbito.trim().isNotEmpty) {
      query['tipoAmbito'] = tipoAmbito.trim();
    }
    if (ongId != null) {
      query['ongId'] = ongId.toString();
    }
    if (produtorId != null) {
      query['produtorId'] = produtorId.toString();
    }
    if (dataInicio != null) {
      query['dataInicio'] = _formatIsoDate(dataInicio);
    }
    if (dataFim != null) {
      query['dataFim'] = _formatIsoDate(dataFim);
    }

    final uri = Uri.parse('${ApiService.url}/eventos')
        .replace(queryParameters: query.isEmpty ? null : query);
    final response = await http.get(uri, headers: ApiService.headers(token: token));

    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'Não foi possível carregar os eventos.',
    ) as List<dynamic>;

    return data
        .whereType<Map<String, dynamic>>()
        .map(Evento.fromJson)
        .toList();
  }

  Future<Evento> buscarEventoPorId(int id, {String? token}) async {
    final response = await http.get(
      Uri.parse('${ApiService.url}/eventos/$id'),
      headers: ApiService.headers(token: token),
    );
    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'Evento não encontrado.',
    ) as Map<String, dynamic>;
    return Evento.fromJson(data);
  }

  String _formatIsoDate(DateTime d) {
    final y = d.year.toString().padLeft(4, '0');
    final m = d.month.toString().padLeft(2, '0');
    final day = d.day.toString().padLeft(2, '0');
    return '$y-$m-$day';
  }
}
