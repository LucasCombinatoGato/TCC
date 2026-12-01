
import 'dart:convert';
import 'package:http/http.dart' as http;

class LocalidadeService {
  static const String baseUrl =
      'https://servicodados.ibge.gov.br/api/v1/localidades';

  Future<List<Map<String, dynamic>>> buscarEstados() async {
    final response = await http.get(
      Uri.parse('$baseUrl/estados?orderBy=nome'),
    );

    if (response.statusCode == 200) {
      final dados = jsonDecode(response.body) as List;

      return dados.map((estado) {
        return {
          'id': estado['id'],
          'nome': estado['nome'],
          'sigla': estado['sigla'],
        };
      }).toList();
    }

    throw Exception('Erro ao carregar estados');
  }

  Future<List<Map<String, dynamic>>> buscarCidades(
      String siglaEstado) async {
    final response = await http.get(
      Uri.parse(
        '$baseUrl/estados/$siglaEstado/municipios?orderBy=nome',
      ),
    );

    if (response.statusCode == 200) {
      final dados = jsonDecode(response.body) as List;

      return dados.map((cidade) {
        return {
          'id': cidade['id'],
          'nome': cidade['nome'],
        };
      }).toList();
    }

    throw Exception('Erro ao carregar cidades');
  }

  Future<List<String>> buscarBairros(
    String cidade,
    String estado,
  ) async {
    // 1. Localiza o município no OpenStreetMap.
    final geocodificacaoUrl = Uri.https(
      'nominatim.openstreetmap.org',
      '/search',
      {
        'city': cidade,
        'state': estado,
        'country': 'Brasil',
        'format': 'jsonv2',
        'limit': '1',
      },
    );

    final geocodificacaoResponse = await http.get(
      geocodificacaoUrl,
      headers: {
        'User-Agent': 'CamoraMobile/1.0',
      },
    );

    if (geocodificacaoResponse.statusCode != 200) {
      throw Exception('Erro ao localizar município');
    }

    final resultados = jsonDecode(
      geocodificacaoResponse.body,
    ) as List;

    if (resultados.isEmpty) {
      return [];
    }

    final municipio = resultados.first;
    final osmId = int.parse(municipio['osm_id'].toString());
    final osmType = municipio['osm_type'].toString();

    // O Overpass trabalha com áreas.
    // Relações precisam do deslocamento de 3600000000.
    final areaId = osmType == 'relation'
        ? osmId + 3600000000
        : osmId;

    // 2. Busca bairros dentro da área do município.
    final consulta = '''
      [out:json][timeout:25];
      area($areaId)->.municipio;
      (
        node["place"~"neighbourhood|suburb|quarter"](area.municipio);
        way["place"~"neighbourhood|suburb|quarter"](area.municipio);
        relation["place"~"neighbourhood|suburb|quarter"](area.municipio);
      );
      out center tags;
    ''';

    final overpassResponse = await http.post(
      Uri.parse('https://overpass-api.de/api/interpreter'),
      headers: {
        'User-Agent': 'CamoraMobile/1.0',
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: {
        'data': consulta,
      },
    );

    if (overpassResponse.statusCode != 200) {
      throw Exception('Erro ao carregar bairros');
    }

    final dados = jsonDecode(
      overpassResponse.body,
    ) as Map<String, dynamic>;

    final elementos = dados['elements'] as List;

    final bairros = <String>{};

    for (final elemento in elementos) {
      final tags = elemento['tags'];

      if (tags != null && tags['name'] != null) {
        bairros.add(tags['name'].toString());
      }
    }

    final lista = bairros.toList();
    lista.sort();

    return lista;
  }
}
