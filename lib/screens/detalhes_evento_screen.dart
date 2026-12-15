import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../utils/color_utils.dart';
import '../utils/constants.dart';
import '../models/evento.dart';
import '../app_state.dart';

class DetalhesEventoScreen extends StatefulWidget {
  final Evento evento;

  const DetalhesEventoScreen({
    super.key,
    required this.evento,
  });

  @override
  State<DetalhesEventoScreen> createState() => _DetalhesEventoScreenState();
}

class _DetalhesEventoScreenState extends State<DetalhesEventoScreen> {
  bool _salvando = false;

  Future<void> _alternarSalvar(int id) async {
    setState(() => _salvando = true);
    try {
      await AppState.instance.alternarEventoSalvo(id);
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(e.toString())),
        );
      }
    } finally {
      if (mounted) setState(() => _salvando = false);
    }
  }

  void _mostrarLinkIngresso(String titulo, String link) {
    showDialog(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: Text(titulo),
        content: SelectableText(link),
        actions: [
          TextButton(
            onPressed: () {
              Clipboard.setData(ClipboardData(text: link));
              Navigator.pop(dialogContext);
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Link copiado para a área de transferência!')),
              );
            },
            child: const Text('Copiar link'),
          ),
          TextButton(
            onPressed: () => Navigator.pop(dialogContext),
            child: const Text('Fechar'),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final evento = widget.evento;
    final id = evento.id;

    return AnimatedBuilder(
      animation: AppState.instance,
      builder: (context, _) {
        final salvo = id != null && AppState.instance.eventosSalvos.contains(id);
        final corPrincipal = parseHexColor(
          evento.identidadeVisual?.corPrincipal,
          AppColors.primary,
        );
        final corSecundaria = parseHexColor(
          evento.identidadeVisual?.corSecundaria,
          AppColors.secondary,
        );
        final estacionamentoTxt = evento.estacionamento
            ? (evento.valorEstacionamento > 0
                ? 'Disponível no local (R\$ ${evento.valorEstacionamento.toStringAsFixed(2)})'
                : 'Disponível no local (Gratuito)')
            : 'Sem estacionamento próprio informado';

        return Scaffold(
          backgroundColor: AppColors.background,
          appBar: AppBar(
            backgroundColor: AppColors.background,
            foregroundColor: corPrincipal,
            elevation: 0,
            title: Text(
              'Detalhes do evento',
              style: TextStyle(
                color: corPrincipal,
                fontWeight: FontWeight.bold,
              ),
            ),
          ),
          body: SingleChildScrollView(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  width: double.infinity,
                  height: 200,
                  decoration: BoxDecoration(
                    gradient: LinearGradient(
                      colors: [corPrincipal, corSecundaria],
                    ),
                    borderRadius: BorderRadius.circular(24),
                  ),
                  child: const Center(
                    child: Icon(
                      Icons.event_rounded,
                      size: 85,
                      color: Colors.white,
                    ),
                  ),
                ),
                const SizedBox(height: 25),
                Text(
                  evento.nome,
                  style: TextStyle(
                    fontSize: 26,
                    fontWeight: FontWeight.bold,
                    color: corPrincipal,
                  ),
                ),
                const SizedBox(height: 15),
                Text(
                  evento.descricao,
                  style: const TextStyle(
                    fontSize: 16,
                    color: AppColors.text,
                    height: 1.5,
                  ),
                ),
                const SizedBox(height: 25),
                _InfoCard(
                  icon: Icons.calendar_month_rounded,
                  titulo: 'Data',
                  descricao: evento.data ?? 'Data a confirmar',
                  cor: AppColors.orange,
                ),
                const SizedBox(height: 12),
                _InfoCard(
                  icon: Icons.access_time_rounded,
                  titulo: 'Horário',
                  descricao: evento.horario ?? 'Horário a confirmar',
                  cor: AppColors.secondary,
                ),
                const SizedBox(height: 12),
                _InfoCard(
                  icon: Icons.location_on_rounded,
                  titulo: 'Local',
                  descricao: evento.local?.enderecoFormatado ?? 'Local a confirmar',
                  cor: AppColors.orangeDark,
                ),
                const SizedBox(height: 12),
                _InfoCard(
                  icon: Icons.person_outline_rounded,
                  titulo: evento.organizadorTipo == 'ONG' ? 'ONG Organizadora' : 'Organizador',
                  descricao: evento.organizadorNome ?? 'Informações a confirmar',
                  cor: AppColors.pink,
                ),
                const SizedBox(height: 12),
                _InfoCard(
                  icon: Icons.verified_user_outlined,
                  titulo: 'Classificação e Estacionamento',
                  descricao:
                      'Classificação: ${evento.classificacaoIndicativa ?? 'Livre'}\nEstacionamento: $estacionamentoTxt',
                  cor: corPrincipal,
                ),
                if (evento.informacoesDias.isNotEmpty) ...[
                  const SizedBox(height: 22),
                  Text(
                    'Programação por Dia',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: corPrincipal,
                    ),
                  ),
                  const SizedBox(height: 10),
                  ...evento.informacoesDias.map((d) => Card(
                        margin: const EdgeInsets.only(bottom: 8),
                        child: ListTile(
                          leading: Icon(Icons.schedule_rounded, color: corPrincipal),
                          title: Text(d.data, style: const TextStyle(fontWeight: FontWeight.bold)),
                          subtitle: Text(
                            'Início: ${d.horaInicio}'
                            '${d.horaIntervalo != null && d.horaIntervalo!.isNotEmpty ? ' • Intervalo: ${d.horaIntervalo}' : ''}'
                            ' • Término: ${d.horaFinal}',
                          ),
                        ),
                      )),
                ],
                if (evento.organizadorContato != null) ...[
                  const SizedBox(height: 12),
                  _InfoCard(
                    icon: Icons.contact_mail_outlined,
                    titulo: 'Contato do Organizador',
                    descricao: [
                      if (evento.organizadorContato!.email?.isNotEmpty ?? false)
                        'E-mail: ${evento.organizadorContato!.email}',
                      if (evento.organizadorContato!.telefone?.isNotEmpty ?? false)
                        'Telefone: ${evento.organizadorContato!.telefone}',
                      if (evento.organizadorContato!.redesSociais?.isNotEmpty ?? false)
                        'Redes: ${evento.organizadorContato!.redesSociais}',
                      if (evento.organizadorContato!.site?.isNotEmpty ?? false)
                        'Site: ${evento.organizadorContato!.site}',
                    ].join('\n'),
                    cor: corSecundaria,
                  ),
                ],
                if (evento.tiposIngresso.isNotEmpty) ...[
                  const SizedBox(height: 22),
                  const Text(
                    'Ingressos / Cotas (Externo)',
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.bold,
                      color: AppColors.primary,
                    ),
                  ),
                  const SizedBox(height: 10),
                  ...evento.tiposIngresso.map((ing) => Card(
                        margin: const EdgeInsets.only(bottom: 10),
                        child: ListTile(
                          title: Text(
                            ing.nome,
                            style: const TextStyle(fontWeight: FontWeight.bold),
                          ),
                          subtitle: Text(
                            '${ing.valor == 0 ? 'Gratuito' : 'R\$ ${ing.valor.toStringAsFixed(2)}'}'
                            '${ing.beneficios != null && ing.beneficios!.isNotEmpty ? ' • ${ing.beneficios}' : ''}',
                          ),
                          trailing: ing.linkCompra != null && ing.linkCompra!.isNotEmpty
                              ? TextButton(
                                  onPressed: () =>
                                      _mostrarLinkIngresso(ing.nome, ing.linkCompra!),
                                  child: const Text('Acessar'),
                                )
                              : null,
                        ),
                      )),
                ],
                const SizedBox(height: 25),
                SizedBox(
                  width: double.infinity,
                  child: ElevatedButton.icon(
                    onPressed: (id == null || _salvando || !AppState.instance.autenticado)
                        ? null
                        : () => _alternarSalvar(id),
                    icon: Icon(
                      salvo
                          ? Icons.bookmark_remove_rounded
                          : Icons.bookmark_add_rounded,
                    ),
                    label: Text(
                      !AppState.instance.autenticado
                          ? 'Entre para salvar eventos'
                          : (salvo ? 'Remover dos salvos' : 'Salvar evento'),
                    ),
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppColors.pink,
                      foregroundColor: Colors.white,
                      padding: const EdgeInsets.symmetric(vertical: 16),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(16),
                      ),
                      textStyle: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ),
                const SizedBox(height: 20),
              ],
            ),
          ),
        );
      },
    );
  }
}

class _InfoCard extends StatelessWidget {
  final IconData icon;
  final String titulo;
  final String descricao;
  final Color cor;

  const _InfoCard({
    required this.icon,
    required this.titulo,
    required this.descricao,
    required this.cor,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        color: cor.withValues(alpha: 0.08),
        borderRadius: BorderRadius.circular(18),
      ),
      child: Row(
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: cor.withValues(alpha: 0.15),
              borderRadius: BorderRadius.circular(14),
            ),
            child: Icon(icon, color: cor, size: 25),
          ),
          const SizedBox(width: 15),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  titulo,
                  style: const TextStyle(
                    fontWeight: FontWeight.bold,
                    color: AppColors.text,
                    fontSize: 15,
                  ),
                ),
                const SizedBox(height: 5),
                Text(
                  descricao,
                  style: const TextStyle(color: AppColors.text, fontSize: 14),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
