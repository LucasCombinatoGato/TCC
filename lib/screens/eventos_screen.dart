
import 'package:flutter/material.dart';

import '../utils/constants.dart';
import '../app_state.dart';
import '../models/evento.dart';
import '../utils/app_routes.dart';
import '../widgets/event_card.dart';

class EventosScreen extends StatefulWidget {
  final bool showBottomNavigation;
  final int? initialTematicaId;

  const EventosScreen({
    super.key,
    this.showBottomNavigation = true,
    this.initialTematicaId,
  });

  @override
  State<EventosScreen> createState() => _EventosScreenState();
}

class _EventosScreenState extends State<EventosScreen> {
  final TextEditingController _searchController = TextEditingController();

  int? _tematicaId;
  String? _cidadeSelecionada;
  DateTime? _dataSelecionada;

  @override
  void initState() {
    super.initState();
    _tematicaId = widget.initialTematicaId;
  }

  List<String> get _cidadesDisponiveis {
    final cidades = AppState.instance.eventos
        .map((evento) => evento.cidade?.trim())
        .where((cidade) => cidade != null && cidade.isNotEmpty)
        .cast<String>()
        .toSet()
        .toList();

    cidades.sort();

    return cidades;
  }

  DateTime? _converterData(String? data) {
    if (data == null || data.trim().isEmpty) {
      return null;
    }

    final valor = data.trim();

    // Formato dd/MM/yyyy
    if (valor.contains('/')) {
      final partes = valor.split('/');

      if (partes.length == 3) {
        final dia = int.tryParse(partes[0]);
        final mes = int.tryParse(partes[1]);
        final ano = int.tryParse(partes[2]);

        if (dia != null && mes != null && ano != null) {
          return DateTime(ano, mes, dia);
        }
      }
    }

    // Formato yyyy-MM-dd
    if (valor.contains('-')) {
      final partes = valor.split('-');

      if (partes.length >= 3) {
        final ano = int.tryParse(partes[0]);
        final mes = int.tryParse(partes[1]);
        final dia = int.tryParse(partes[2]);

        if (dia != null && mes != null && ano != null) {
          return DateTime(ano, mes, dia);
        }
      }
    }

    return null;
  }

  bool _mesmoDia(DateTime a, DateTime b) {
    return a.year == b.year &&
        a.month == b.month &&
        a.day == b.day;
  }

  List<Evento> get _eventosFiltrados {
    final pesquisa = _searchController.text.trim().toLowerCase();

    return AppState.instance.eventos.where((evento) {
      final matchesSearch = pesquisa.isEmpty ||
          evento.nome.toLowerCase().contains(pesquisa) ||
          evento.descricao.toLowerCase().contains(pesquisa);

      final matchesTheme =
          _tematicaId == null || evento.idTematica == _tematicaId;

      final matchesCity = _cidadeSelecionada == null ||
          evento.cidade?.trim() == _cidadeSelecionada;

      final dataEvento = _converterData(evento.data);

      final matchesDate = _dataSelecionada == null ||
          (dataEvento != null &&
              _mesmoDia(dataEvento, _dataSelecionada!));

      return matchesSearch &&
          matchesTheme &&
          matchesCity &&
          matchesDate;
    }).toList();
  }

  Future<void> selecionarData() async {
    final data = await showDatePicker(
      context: context,
      initialDate: _dataSelecionada ?? DateTime.now(),
      firstDate: DateTime(2020),
      lastDate: DateTime(2035),
      helpText: 'Selecione a data do evento',
    );

    if (data != null) {
      setState(() {
        _dataSelecionada = data;
      });
    }
  }

  void limparFiltros() {
    setState(() {
      _searchController.clear();
      _tematicaId = null;
      _cidadeSelecionada = null;
      _dataSelecionada = null;
    });
  }

  String _formatarData(DateTime data) {
    final dia = data.day.toString().padLeft(2, '0');
    final mes = data.month.toString().padLeft(2, '0');

    return '$dia/$mes/${data.year}';
  }

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final eventosFiltrados = _eventosFiltrados;

    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: AppColors.background,
        foregroundColor: AppColors.primary,
        elevation: 0,
        title: const Text(
          'Eventos',
          style: TextStyle(
            fontWeight: FontWeight.bold,
            color: AppColors.primary,
          ),
        ),
      ),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.all(18),
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [
                    AppColors.primary,
                    AppColors.secondary,
                  ],
                ),
                borderRadius: BorderRadius.circular(22),
              ),
              child: const Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Encontre sua próxima experiência',
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 22,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  SizedBox(height: 8),
                  Text(
                    'Explore eventos e descubra novos momentos.',
                    style: TextStyle(color: Colors.white),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 22),

            TextField(
              controller: _searchController,
              onChanged: (_) => setState(() {}),
              decoration: InputDecoration(
                hintText: 'Buscar eventos',
                prefixIcon: const Icon(
                  Icons.search,
                  color: AppColors.primary,
                ),
                filled: true,
                fillColor: Colors.grey.shade50,
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(16),
                  borderSide: BorderSide.none,
                ),
              ),
            ),

            const SizedBox(height: 16),

            Row(
              children: [
                const Icon(
                  Icons.filter_list_rounded,
                  color: AppColors.primary,
                ),
                const SizedBox(width: 8),
                const Text(
                  'Temática:',
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    color: AppColors.text,
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: DropdownButton<int?>(
                    isExpanded: true,
                    value: _tematicaId,
                    hint: const Text('Todas'),
                    items: [
                      const DropdownMenuItem<int?>(
                        value: null,
                        child: Text('Todas'),
                      ),
                      ...AppState.instance.tematicas.map(
                        (tematica) => DropdownMenuItem<int?>(
                          value: tematica.id,
                          child: Text(tematica.nome),
                        ),
                      ),
                    ],
                    onChanged: (value) {
                      setState(() {
                        _tematicaId = value;
                      });
                    },
                  ),
                ),
              ],
            ),

            const SizedBox(height: 10),

            Row(
              children: [
                Expanded(
                  child: DropdownButtonFormField<String?>(
                    value: _cidadeSelecionada,
                    isExpanded: true,
                    decoration: const InputDecoration(
                      labelText: 'Cidade',
                      prefixIcon: Icon(
                        Icons.location_on_outlined,
                        color: AppColors.primary,
                      ),
                    ),
                    items: [
                      const DropdownMenuItem<String?>(
                        value: null,
                        child: Text('Todas as cidades'),
                      ),
                      ..._cidadesDisponiveis.map(
                        (cidade) => DropdownMenuItem<String?>(
                          value: cidade,
                          child: Text(cidade),
                        ),
                      ),
                    ],
                    onChanged: (value) {
                      setState(() {
                        _cidadeSelecionada = value;
                      });
                    },
                  ),
                ),
              ],
            ),

            const SizedBox(height: 12),

            Row(
              children: [
                Expanded(
                  child: OutlinedButton.icon(
                    onPressed: selecionarData,
                    icon: const Icon(
                      Icons.calendar_month,
                      color: AppColors.primary,
                    ),
                    label: Text(
                      _dataSelecionada == null
                          ? 'Filtrar por data'
                          : _formatarData(_dataSelecionada!),
                    ),
                    style: OutlinedButton.styleFrom(
                      foregroundColor: AppColors.primary,
                    ),
                  ),
                ),

                if (_cidadeSelecionada != null ||
                    _dataSelecionada != null ||
                    _tematicaId != null ||
                    _searchController.text.isNotEmpty) ...[
                  const SizedBox(width: 10),
                  IconButton(
                    onPressed: limparFiltros,
                    tooltip: 'Limpar filtros',
                    icon: const Icon(
                      Icons.filter_alt_off,
                      color: AppColors.pink,
                    ),
                  ),
                ],
              ],
            ),

            const SizedBox(height: 18),

            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text(
                  'Eventos disponíveis',
                  style: TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.bold,
                    color: AppColors.primary,
                  ),
                ),
                Text(
                  '${eventosFiltrados.length}',
                  style: const TextStyle(
                    color: AppColors.secondary,
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ],
            ),

            const SizedBox(height: 10),

            Expanded(
              child: eventosFiltrados.isEmpty
                  ? const Center(
                      child: Text(
                        'Nenhum evento encontrado.',
                        textAlign: TextAlign.center,
                      ),
                    )
                  : ListView.builder(
                      itemCount: eventosFiltrados.length,
                      itemBuilder: (context, index) {
                        final evento = eventosFiltrados[index];

                        return EventCard(
                          nome: evento.nome,
                          descricao: evento.descricao,
                          data: evento.data ?? 'Data a confirmar',
                          onTap: () {
                            Navigator.pushNamed(
                              context,
                              AppRoutes.detalhesEvento,
                              arguments: evento,
                            );
                          },
                        );
                      },
                    ),
            ),
          ],
        ),
      ),
    );
  }
}
