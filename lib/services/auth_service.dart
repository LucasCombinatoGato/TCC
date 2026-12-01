import 'api_service.dart';

class AuthService {
  final String baseUrl = ApiService.baseUrl;

  Future<bool> login(String email, String senha) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Login ainda não implementado.');
  }

  Future<bool> cadastro({
    required String nome,
    required String email,
    required String senha,
    required String estado,
    required String cidade,
    required String bairro,
  }) async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Cadastro ainda não implementado.');
  }

  Future<void> logout() async {
    // Implementar quando a API estiver pronta.
    throw UnimplementedError('Logout ainda não implementado.');
  }
}