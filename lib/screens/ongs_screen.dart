import 'package:flutter/material.dart';
import '../app_state.dart';
import '../models/evento.dart';
import '../models/ong.dart';
import '../services/evento_service.dart';
import '../utils/app_routes.dart';
import '../utils/color_utils.dart';
import '../utils/constants.dart';
import '../widgets/event_card.dart';

class OngsScreen extends StatefulWidget {
  const OngsScreen({super.key});

  @override
  State<OngsScreen> createState() => _OngsScreenState();
}

class _OngsScreenState extends State<OngsScreen> {
  final TextEditingController _searchController = TextEditingController();
  final EventoService _eventoService = EventoService();

  Ong? _ongSelecionada;
  List<Evento> _acoesOng = [];
  bool _carregandoAcoes = false;

  @override
  void initState() {
    super.initState();
    if (AppState.instance.ongs.isEmpty) {
      AppState.instance.carregarOngs();
    }
  }

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  Future<void> _selecionarOng(Ong ong) async {
    setState(() {
      _ongSelecionada = ong;
      _acoesOng = [];
      _carregandoAcoes = true;
    });
    if (ong.id != null) {
      try {
        final acoes = await _eventoService.buscarEventos(
          ongId: ong.id,
          token: AppState.instance.token,
        );
        if (!mounted) return;
        setState(() {
          _acoesOng = acoes;
          _carregandoAcoes = false;
        });
      } catch (_) {
        if (!mounted) return;
        setState(() => _carregandoAcoes = false);
      }
    } else {
      setState(() => _carregandoAcoes = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_ongSelecionada != null) {
      return _buildDetalhesOng(_ongSelecionada!);
    }

    return AnimatedBuilder(
      animation: AppState.instance,
      builder: (context, _) {
        final termo = _searchController.text.trim().toLowerCase();
        final ongs = AppState.instance.ongs.where((o) {
          if (termo.isEmpty) return true;
          return o.nome.toLowerCase().contains(termo) ||
              (o.descricao ?? '').toLowerCase().contains(termo) ||
              (o.local?.cidade ?? '').toLowerCase().contains(termo);
        }).toList();

        return Scaffold(
          backgroundColor: AppColors.background,
          appBar: AppBar(
            backgroundColor: AppColors.background,
            foregroundColor: AppColors.primary,
            elevation: 0,
            title: const Text(
              'ONGs & Ações Sociais',
              style: TextStyle(
                fontWeight: FontWeight.bold,
                color: AppColors.primary,
              ),
            ),
            actions: [
              IconButton(
                onPressed: () => AppState.instance.carregarOngs(),
                icon: const Icon(Icons.refresh_rounded, color: AppColors.primary),
              ),
            ],
          ),
          body: Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              children: [
                TextField(
                  controller: _searchController,
                  onChanged: (_) => setState(() {}),
                  decoration: InputDecoration(
                    hintText: 'Buscar ONG ou cidade...',
                    prefixIcon: const Icon(Icons.search, color: AppColors.primary),
                    filled: true,
                    fillColor: Colors.grey.shade50,
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(16),
                      borderSide: BorderSide.none,
                    ),
                  ),
                ),
                const SizedBox(height: 16),
                Expanded(
                  child: ongs.isEmpty
                      ? const Center(child: Text('Nenhuma ONG encontrada.'))
                      : ListView.builder(
                          itemCount: ongs.length,
                          itemBuilder: (context, index) {
                            final ong = ongs[index];
                            final cor = parseHexColor(
                              ong.identidadeVisual?.corPrincipal,
                              AppColors.primary,
                            );
                            return Card(
                              margin: const EdgeInsets.only(bottom: 12),
                              child: ListTile(
                                leading: CircleAvatar(
                                  backgroundColor: cor.withValues(alpha: 0.14),
                                  child: Icon(Icons.volunteer_activism_rounded, color: cor),
                                ),
                                title: Text(
                                  ong.nome,
                                  style: const TextStyle(fontWeight: FontWeight.bold),
                                ),
                                subtitle: Text(
                                  ong.descricao ?? ong.local?.enderecoFormatado ?? ong.email,
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                ),
                                trailing: const Icon(Icons.arrow_forward_ios, size: 16),
                                onTap: () => _selecionarOng(ong),
                              ),
                            );
                          },
                        ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _buildDetalhesOng(Ong ong) {
    final cor1 = parseHexColor(ong.identidadeVisual?.corPrincipal, AppColors.primary);
    final cor2 = parseHexColor(ong.identidadeVisual?.corSecundaria, AppColors.secondary);

    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: cor1,
        foregroundColor: Colors.white,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () => setState(() => _ongSelecionada = null),
        ),
        title: Text(ong.nome),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                gradient: LinearGradient(colors: [cor1, cor2]),
                borderRadius: BorderRadius.circular(20),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    ong.nome,
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 22,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  if (ong.descricao != null && ong.descricao!.isNotEmpty) ...[
                    const SizedBox(height: 10),
                    Text(
                      ong.descricao!,
                      style: const TextStyle(color: Colors.white, height: 1.4),
                    ),
                  ],
                ],
              ),
            ),
            const SizedBox(height: 18),
            if (ong.local != null)
              ListTile(
                contentPadding: EdgeInsets.zero,
                leading: Icon(Icons.location_on_outlined, color: cor1),
                title: const Text('Localização', style: TextStyle(fontWeight: FontWeight.bold)),
                subtitle: Text(ong.local!.enderecoFormatado),
              ),
            if (ong.dadosContato != null)
              ListTile(
                contentPadding: EdgeInsets.zero,
                leading: Icon(Icons.contact_mail_outlined, color: cor1),
                title: const Text('Contato', style: TextStyle(fontWeight: FontWeight.bold)),
                subtitle: Text(
                  [
                    if (ong.dadosContato!.email != null && ong.dadosContato!.email!.isNotEmpty)
                      'E-mail: ${ong.dadosContato!.email}',
                    if (ong.dadosContato!.telefone != null && ong.dadosContato!.telefone!.isNotEmpty)
                      'Tel: ${ong.dadosContato!.telefone}',
                    if (ong.dadosContato!.redesSociais != null && ong.dadosContato!.redesSociais!.isNotEmpty)
                      'Redes: ${ong.dadosContato!.redesSociais}',
                    if (ong.dadosContato!.site != null && ong.dadosContato!.site!.isNotEmpty)
                      'Site: ${ong.dadosContato!.site}',
                  ].join('\n'),
                ),
              ),
            const SizedBox(height: 16),
            Text(
              'Ações e Eventos da ONG',
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.bold,
                color: cor1,
              ),
            ),
            const SizedBox(height: 10),
            if (_carregandoAcoes)
              const Center(child: CircularProgressIndicator())
            else if (_acoesOng.isEmpty)
              const Text('Nenhuma ação publicada no momento.')
            else
              ..._acoesOng.map(
                (ev) => EventCard(
                  nome: ev.nome,
                  descricao: ev.descricao,
                  data: ev.data ?? 'Data a confirmar',
                  onTap: () => Navigator.pushNamed(
                    context,
                    AppRoutes.detalhesEvento,
                    arguments: ev,
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}
