import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;

class ApiException implements Exception {
  final int statusCode;
  final String message;

  ApiException(this.statusCode, this.message);

  @override
  String toString() => message;
}

class ApiService {
  static const String _envUrl =
      String.fromEnvironment('API_URL', defaultValue: '');

  static String get baseUrl {
    if (_envUrl.isNotEmpty) return _envUrl;
    if (!kIsWeb && defaultTargetPlatform == TargetPlatform.android) {
      return 'http://10.0.2.2:8080';
    }
    return 'http://localhost:8080';
  }

  static String get url => '$baseUrl/api';

  static Map<String, String> headers({String? token}) {
    return {
      'Content-Type': 'application/json; charset=UTF-8',
      'Accept': 'application/json',
      if (token != null && token.isNotEmpty) 'Authorization': 'Bearer $token',
    };
  }

  static dynamic decodeResponse(http.Response response, {String? fallbackError}) {
    final text = utf8.decode(response.bodyBytes);
    dynamic body;
    if (text.isNotEmpty) {
      try {
        body = jsonDecode(text);
      } catch (_) {
        body = null;
      }
    }

    if (response.statusCode >= 200 && response.statusCode < 300) {
      return body;
    }

    String msg = fallbackError ?? 'Erro na comunicação com o servidor.';
    if (body is Map<String, dynamic>) {
      final detalhes = body['detalhes'];
      if (detalhes is Map<String, dynamic> && detalhes.isNotEmpty) {
        msg = detalhes.values.map((v) => v.toString()).join(' | ');
      } else if (body['mensagem'] != null) {
        msg = body['mensagem'].toString();
      }
    }
    throw ApiException(response.statusCode, msg);
  }
}
