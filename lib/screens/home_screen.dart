
import 'package:flutter/material.dart';
import '../utils/constants.dart';
import '../utils/app_routes.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: AppColors.background,
        elevation: 0,
        title: const Text(
          'camora',
          style: TextStyle(
            color: AppColors.primary,
            fontSize: 26,
            fontWeight: FontWeight.bold,
          ),
        ),
        actions: [
          IconButton(
            icon: const Icon(
              Icons.notifications_none_rounded,
              color: AppColors.primary,
              size: 28,
            ),
            onPressed: () {
              Navigator.pushNamed(context, AppRoutes.notificacoes);
            },
          ),
          IconButton(
            icon: const Icon(
              Icons.person_outline_rounded,
              color: AppColors.primary,
              size: 28,
            ),
            onPressed: () {
              Navigator.pushNamed(context, AppRoutes.perfil);
            },
          ),
        ],
      ),

      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(24),
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [
                    AppColors.primary,
                    AppColors.secondary,
                  ],
                ),
                borderRadius: BorderRadius.circular(24),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    'Descubra novos\nmomentos!',
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 26,
                      fontWeight: FontWeight.bold,
                    ),
                  ),

                  const SizedBox(height: 12),

                  const Text(
                    'Encontre experiências, conecte-se e participe.',
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 14,
                    ),
                  ),

                  const SizedBox(height: 22),

                  ElevatedButton(
                    onPressed: () {
                      Navigator.pushNamed(context, AppRoutes.eventos);
                    },
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppColors.orange,
                      foregroundColor: Colors.white,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(14),
                      ),
                      padding: const EdgeInsets.symmetric(
                        horizontal: 20,
                        vertical: 14,
                      ),
                    ),
                    child: const Text(
                      'Explorar eventos',
                      style: TextStyle(
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 30),

            const Text(
              'Explore',
              style: TextStyle(
                fontSize: 22,
                fontWeight: FontWeight.bold,
                color: AppColors.primary,
              ),
            ),

            const SizedBox(height: 15),

            Row(
              children: [
                Expanded(
                  child: _HomeCard(
                    icon: Icons.event_available_rounded,
                    titulo: 'Eventos',
                    cor: AppColors.orange,
                    onTap: () {
                      Navigator.pushNamed(context, AppRoutes.eventos);
                    },
                  ),
                ),

                const SizedBox(width: 12),

                Expanded(
                  child: _HomeCard(
                    icon: Icons.category_rounded,
                    titulo: 'Temáticas',
                    cor: AppColors.secondary,
                    onTap: () {
                      Navigator.pushNamed(context, AppRoutes.tematicas);
                    },
                  ),
                ),
              ],
            ),

            const SizedBox(height: 12),

            Row(
              children: [
                Expanded(
                  child: _HomeCard(
                    icon: Icons.volunteer_activism_rounded,
                    titulo: 'ONGs',
                    cor: AppColors.pink,
                    onTap: () {
                      Navigator.pushNamed(
                        context,
                        AppRoutes.ongs,
                      );
                    },
                  ),
                ),

                const SizedBox(width: 12),

                Expanded(
                  child: _HomeCard(
                    icon: Icons.bookmark_rounded,
                    titulo: 'Salvos',
                    cor: AppColors.orangeDark,
                    onTap: () {
                      Navigator.pushNamed(
                        context,
                        AppRoutes.eventosSalvos,
                      );
                    },
                  ),
                ),
              ],
            ),

            const SizedBox(height: 30),

            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: AppColors.orange.withValues(alpha: 0.12),
                borderRadius: BorderRadius.circular(20),
              ),
              child: const Row(
                children: [
                  Icon(
                    Icons.favorite_rounded,
                    color: AppColors.pink,
                    size: 35,
                  ),

                  SizedBox(width: 15),

                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Viva mais experiências',
                          style: TextStyle(
                            fontWeight: FontWeight.bold,
                            fontSize: 16,
                            color: AppColors.primary,
                          ),
                        ),

                        SizedBox(height: 5),

                        Text(
                          'Descubra eventos que combinam com você.',
                          style: TextStyle(
                            color: AppColors.text,
                            fontSize: 13,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),

            const SizedBox(height: 20),
          ],
        ),
      ),
    );
  }
}

class _HomeCard extends StatelessWidget {
  final IconData icon;
  final String titulo;
  final Color cor;
  final VoidCallback onTap;

  const _HomeCard({
    required this.icon,
    required this.titulo,
    required this.cor,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(20),
      child: Container(
        padding: const EdgeInsets.symmetric(
          vertical: 25,
          horizontal: 15,
        ),
        decoration: BoxDecoration(
          color: cor.withValues(alpha: 0.10),
          borderRadius: BorderRadius.circular(20),
        ),
        child: Column(
          children: [
            Icon(
              icon,
              color: cor,
              size: 35,
            ),

            const SizedBox(height: 12),

            Text(
              titulo,
              style: const TextStyle(
                fontWeight: FontWeight.bold,
                fontSize: 15,
                color: AppColors.text,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
