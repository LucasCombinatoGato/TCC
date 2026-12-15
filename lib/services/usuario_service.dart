import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/usuario.dart';
import 'api_service.dart';

class UsuarioService {
  Future<Usuario> buscarPerfil(String token) async {
    final response = await http.get(
      Uri.parse('${ApiService.url}/usuarios/me'),
      headers: ApiService.headers(token: token),
    );
    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'Erro ao carregar perfil.',
    ) as Map<String, dynamic>;
    return Usuario.fromJson(data);
  }

  Future<Usuario> atualizarPreferencias(
    String token,
    List<int> tematicasIds,
  ) async {
    final response = await http.put(
      Uri.parse('${ApiService.url}/usuarios/me/preferencias'),
      headers: ApiService.headers(token: token),
      body: jsonEncode({'tematicasIds': tematicasIds}),
    );
    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'Erro ao atualizar preferências.',
    ) as Map<String, dynamic>;
    return Usuario.fromJson(data);
  }
}
