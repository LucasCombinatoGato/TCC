import 'dart:convert';
import 'package:http/http.dart' as http;
import 'api_service.dart';

class AuthSession {
  final String token;
  final String id;
  final String nome;
  final String email;
  final String role;

  AuthSession({
    required this.token,
    required this.id,
    required this.nome,
    required this.email,
    required this.role,
  });

  factory AuthSession.fromJson(Map<String, dynamic> json) {
    return AuthSession(
      token: json['token']?.toString() ?? '',
      id: json['id']?.toString() ?? '',
      nome: json['nome']?.toString() ?? '',
      email: json['email']?.toString() ?? '',
      role: json['role']?.toString() ?? 'ROLE_USER',
    );
  }
}

class AuthService {
  Future<AuthSession> login(String email, String senha) async {
    final response = await http.post(
      Uri.parse('${ApiService.url}/auth/login'),
      headers: ApiService.headers(),
      body: jsonEncode({
        'email': email.trim(),
        'senha': senha,
        'tipoPerfil': 'ROLE_USER',
      }),
    );

    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'E-mail ou senha inválidos.',
    ) as Map<String, dynamic>;
    return AuthSession.fromJson(data);
  }

  Future<AuthSession> cadastro({
    required String cpf,
    required String nome,
    required String email,
    required String senha,
    required String estado,
    required String cidade,
    required String bairro,
    List<int>? tematicasPreferidasIds,
  }) async {
    final response = await http.post(
      Uri.parse('${ApiService.url}/auth/register/usuario'),
      headers: ApiService.headers(),
      body: jsonEncode({
        'cpf': cpf.trim(),
        'nome': nome.trim(),
        'email': email.trim(),
        'senha': senha,
        'local': {
          'uf': estado.trim().toUpperCase(),
          'cidade': cidade.trim(),
          'bairro': bairro.trim(),
        },
        'tematicasPreferidasIds': ?tematicasPreferidasIds,
      }),
    );

    final data = ApiService.decodeResponse(
      response,
      fallbackError: 'Não foi possível concluir o cadastro.',
    ) as Map<String, dynamic>;
    return AuthSession.fromJson(data);
  }
}
