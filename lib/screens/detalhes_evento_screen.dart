
import 'package:flutter/material.dart';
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
  State<DetalhesEventoScreen> createState() =>
      _DetalhesEventoScreenState();
}

class _DetalhesEventoScreenState
    extends State<DetalhesEventoScreen> {

  @override
  Widget build(BuildContext context) {
    final evento = widget.evento;
    final id = evento.id;

    final salvo = id != null &&
        AppState.instance.eventosSalvos.contains(id);

    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: AppColors.background,
        foregroundColor: AppColors.primary,
        elevation: 0,
        title: const Text(
          'Detalhes do evento',
          style: TextStyle(
            color: AppColors.primary,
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
                gradient: const LinearGradient(
                  colors: [
                    AppColors.primary,
                    AppColors.secondary,
                  ],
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
              style: const TextStyle(
                fontSize: 26,
                fontWeight: FontWeight.bold,
                color: AppColors.primary,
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

            const _InfoCard(
              icon: Icons.location_on_rounded,
              titulo: 'Local',
              descricao: 'Local a confirmar',
              cor: AppColors.orangeDark,
            ),

            const SizedBox(height: 12),

            const _InfoCard(
              icon: Icons.person_outline_rounded,
              titulo: 'Organizador',
              descricao: 'Informações a confirmar',
              cor: AppColors.pink,
            ),

            const SizedBox(height: 30),

            SizedBox(
              width: double.infinity,
              child: ElevatedButton.icon(
                onPressed: id == null
                    ? null
                    : () {
                        AppState.instance.alternarEventoSalvo(id);
                        setState(() {});
                      },
                icon: Icon(
                  salvo
                      ? Icons.bookmark_remove_rounded
                      : Icons.bookmark_add_rounded,
                ),
                label: Text(
                  salvo ? 'Remover dos salvos' : 'Salvar evento',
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
        color: cor.withOpacity(0.08),
        borderRadius: BorderRadius.circular(18),
      ),
      child: Row(
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: BoxDecoration(
              color: cor.withOpacity(0.15),
              borderRadius: BorderRadius.circular(14),
            ),
            child: Icon(
              icon,
              color: cor,
              size: 25,
            ),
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
                  style: const TextStyle(
                    color: AppColors.text,
                    fontSize: 14,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
