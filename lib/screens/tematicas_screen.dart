
import 'package:flutter/material.dart';
import '../utils/constants.dart';
import '../app_state.dart';
import '../screens/eventos_screen.dart';

class TematicasScreen extends StatefulWidget {
  final bool selecionarPreferencias;

  const TematicasScreen({
    super.key,
    this.selecionarPreferencias = false,
  });

  @override
  State<TematicasScreen> createState() => _TematicasScreenState();
}

class _TematicasScreenState extends State<TematicasScreen> {
  final List<Color> cores = [
    AppColors.primary,
    AppColors.secondary,
    AppColors.orange,
    AppColors.pink,
    AppColors.orangeDark,
  ];

  final List<IconData> icones = [
    Icons.music_note_rounded,
    Icons.palette_rounded,
    Icons.restaurant_rounded,
    Icons.sports_soccer_rounded,
    Icons.favorite_rounded,
    Icons.theater_comedy_rounded,
    Icons.school_rounded,
    Icons.nature_rounded,
  ];

  @override
  void initState() {
    super.initState();
    if (AppState.instance.tematicas.isEmpty) {
      AppState.instance.carregarTematicas();
    }
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: AppState.instance,
      builder: (context, _) {
        final tematicas = AppState.instance.tematicas;
        return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: AppColors.background,
        elevation: 0,
        foregroundColor: AppColors.primary,
        title: Text(
          widget.selecionarPreferencias
              ? 'Suas preferências'
              : 'Temáticas',
          style: const TextStyle(
            color: AppColors.primary,
            fontWeight: FontWeight.bold,
          ),
        ),
      ),
      body: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [
                    AppColors.primary,
                    AppColors.secondary,
                  ],
                ),
                borderRadius: BorderRadius.circular(22),
              ),
              child: Text(
                widget.selecionarPreferencias
                    ? 'Escolha o que mais combina com você.'
                    : 'Explore eventos por seus interesses.',
                style: const TextStyle(
                  color: Colors.white,
                  fontSize: 19,
                  fontWeight: FontWeight.bold,
                ),
              ),
            ),

            const SizedBox(height: 22),

            Expanded(
              child: tematicas.isEmpty
                  ? const Center(
                      child: Text('Nenhuma temática disponível.'),
                    )
                  : GridView.builder(
                      itemCount: tematicas.length,
                      gridDelegate:
                          const SliverGridDelegateWithFixedCrossAxisCount(
                        crossAxisCount: 2,
                        crossAxisSpacing: 14,
                        mainAxisSpacing: 14,
                        childAspectRatio: 1.15,
                      ),
                      itemBuilder: (context, index) {
                        final tematica = tematicas[index];
                        final id = tematica.id;
                        final selecionada = id != null &&
                            AppState.instance.preferencias.contains(id);
                        final cor = cores[index % cores.length];
                        final icone = icones[index % icones.length];

                        return InkWell(
                          borderRadius: BorderRadius.circular(22),
                          onTap: () {
                            if (widget.selecionarPreferencias) {
                              if (id != null) {
                                setState(() {
                                  AppState.instance.alternarPreferencia(id);
                                });
                              }
                            } else {
                              Navigator.push(
                                context,
                                MaterialPageRoute(
                                  builder: (_) => EventosScreen(
                                    showBottomNavigation: false,
                                    initialTematicaId: id,
                                  ),
                                ),
                              );
                            }
                          },
                          child: Container(
                            padding: const EdgeInsets.all(18),
                            decoration: BoxDecoration(
                              color: cor.withValues(alpha: 0.10),
                              borderRadius: BorderRadius.circular(22),
                              border: Border.all(
                                color: selecionada
                                    ? cor
                                    : cor.withValues(alpha: 0.15),
                                width: selecionada ? 2 : 1,
                              ),
                            ),
                            child: Column(
                              mainAxisAlignment: MainAxisAlignment.center,
                              children: [
                                Icon(
                                  icone,
                                  size: 38,
                                  color: cor,
                                ),

                                const SizedBox(height: 12),

                                Text(
                                  tematica.nome,
                                  textAlign: TextAlign.center,
                                  style: const TextStyle(
                                    fontWeight: FontWeight.bold,
                                    fontSize: 15,
                                    color: AppColors.text,
                                  ),
                                ),

                                if (widget.selecionarPreferencias) ...[
                                  const SizedBox(height: 8),
                                  Icon(
                                    selecionada
                                        ? Icons.check_circle
                                        : Icons.add_circle_outline,
                                    color: cor,
                                  ),
                                ],
                              ],
                            ),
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
}
