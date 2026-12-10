import 'api_service.dart';
import '../models/usuario.dart';

class UsuarioService {
  final String baseUrl = ApiService.baseUrl;

  Future<Usuario> buscarUsuario(int id) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Busca de usuário ainda não implementada.');
  }

  Future<bool> atualizarUsuario(Usuario usuario) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Atualização de usuário ainda não implementada.');
  }
}