
import 'package:flutter/material.dart';
import '../utils/constants.dart';
import '../utils/app_routes.dart';
import '../app_state.dart';
import '../models/evento.dart';

class EventosSalvosScreen extends StatefulWidget {
  const EventosSalvosScreen({super.key});

  @override
  State<EventosSalvosScreen> createState() =>
      _EventosSalvosScreenState();
}

class _EventosSalvosScreenState extends State<EventosSalvosScreen> {
  List<Evento> get eventosSalvos {
    return AppState.instance.eventosSalvosLista;
  }

  Future<void> removerEvento(int id) async {
    try {
      await AppState.instance.alternarEventoSalvo(id);
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Evento removido dos salvos.'),
        ),
      );
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(e.toString())),
      );
    }
  }

  Future<void> abrirDetalhes(Evento evento) async {
    await Navigator.pushNamed(
      context,
      AppRoutes.detalhesEvento,
      arguments: evento,
    );

    if (!mounted) return;

    setState(() {});
  }

  @override
  void initState() {
    super.initState();
    if (AppState.instance.autenticado) {
      AppState.instance.carregarEventosSalvos();
    }
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: AppState.instance,
      builder: (context, _) {
        final lista = eventosSalvos;
        return Scaffold(
      backgroundColor: AppColors.background,

      appBar: AppBar(
        backgroundColor: AppColors.background,
        elevation: 0,
        title: const Text(
          'Eventos salvos',
          style: TextStyle(
            color: AppColors.primary,
            fontWeight: FontWeight.bold,
          ),
        ),
      ),

      body: lista.isEmpty
          ? Center(
              child: Padding(
                padding: const EdgeInsets.all(30),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Container(
                      padding: const EdgeInsets.all(30),
                      decoration: BoxDecoration(
                        color: AppColors.pink.withValues(alpha: 0.10),
                        shape: BoxShape.circle,
                      ),
                      child: const Icon(
                        Icons.bookmark_rounded,
                        size: 70,
                        color: AppColors.pink,
                      ),
                    ),

                    const SizedBox(height: 25),

                    const Text(
                      'Seus eventos favoritos',
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontSize: 23,
                        fontWeight: FontWeight.bold,
                        color: AppColors.primary,
                      ),
                    ),

                    const SizedBox(height: 12),

                    const Text(
                      'Aqui ficarão os eventos que você salvar '
                      'para participar depois.',
                      textAlign: TextAlign.center,
                      style: TextStyle(
                        fontSize: 15,
                        color: AppColors.text,
                      ),
                    ),

                    const SizedBox(height: 25),

                    ElevatedButton(
                      onPressed: () {
                        Navigator.pushNamed(
                          context,
                          AppRoutes.eventos,
                        );
                      },
                      style: ElevatedButton.styleFrom(
                        backgroundColor: AppColors.primary,
                        foregroundColor: Colors.white,
                        padding: const EdgeInsets.symmetric(
                          horizontal: 25,
                          vertical: 14,
                        ),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(14),
                        ),
                      ),
                      child: const Text(
                        'Explorar eventos',
                      ),
                    ),
                  ],
                ),
              ),
            )

          : Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(
                    20,
                    15,
                    20,
                    10,
                  ),
                  child: Text(
                    '${lista.length} '
                    '${lista.length == 1 ? 'evento salvo' : 'eventos salvos'}',
                    style: const TextStyle(
                      color: AppColors.secondary,
                      fontWeight: FontWeight.w600,
                      fontSize: 15,
                    ),
                  ),
                ),

                Expanded(
                  child: ListView.builder(
                    padding: const EdgeInsets.fromLTRB(
                      20,
                      5,
                      20,
                      20,
                    ),
                    itemCount: lista.length,
                    itemBuilder: (context, index) {
                      final evento = lista[index];

                      return Card(
                        elevation: 0,
                        margin: const EdgeInsets.only(
                          bottom: 15,
                        ),
                        color: Colors.white,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(18),
                          side: BorderSide(
                            color: Colors.grey.withValues(alpha: 0.15),
                          ),
                        ),
                        child: InkWell(
                          borderRadius: BorderRadius.circular(18),
                          onTap: () {
                            abrirDetalhes(evento);
                          },
                          child: Padding(
                            padding: const EdgeInsets.all(16),
                            child: Row(
                              crossAxisAlignment:
                                  CrossAxisAlignment.start,
                              children: [
                                Container(
                                  width: 60,
                                  height: 60,
                                  decoration: BoxDecoration(
                                    color: AppColors.secondary
                                        .withValues(alpha: 0.12),
                                    borderRadius:
                                        BorderRadius.circular(15),
                                  ),
                                  child: const Icon(
                                    Icons.event_rounded,
                                    color: AppColors.primary,
                                    size: 32,
                                  ),
                                ),

                                const SizedBox(width: 14),

                                Expanded(
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Text(
                                        evento.nome,
                                        style: const TextStyle(
                                          fontSize: 16,
                                          fontWeight:
                                              FontWeight.bold,
                                          color: AppColors.primary,
                                        ),
                                      ),

                                      const SizedBox(height: 7),

                                      Text(
                                        evento.data ??
                                            'Data a confirmar',
                                        style: const TextStyle(
                                          color: AppColors.secondary,
                                          fontWeight:
                                              FontWeight.w600,
                                        ),
                                      ),

                                      const SizedBox(height: 6),

                                      Text(
                                        evento.descricao,
                                        maxLines: 2,
                                        overflow:
                                            TextOverflow.ellipsis,
                                        style: const TextStyle(
                                          color: AppColors.text,
                                          fontSize: 13,
                                        ),
                                      ),

                                      const SizedBox(height: 12),

                                      Row(
                                        children: [
                                          Expanded(
                                            child: TextButton.icon(
                                              onPressed: () {
                                                abrirDetalhes(
                                                  evento,
                                                );
                                              },
                                              icon: const Icon(
                                                Icons
                                                    .arrow_forward_rounded,
                                                size: 18,
                                              ),
                                              label: const Text(
                                                'Ver detalhes',
                                              ),
                                              style:
                                                  TextButton.styleFrom(
                                                foregroundColor:
                                                    AppColors.primary,
                                              ),
                                            ),
                                          ),

                                          IconButton(
                                            onPressed: evento.id ==
                                                    null
                                                ? null
                                                : () {
                                                    removerEvento(
                                                      evento.id!,
                                                    );
                                                  },
                                            icon: const Icon(
                                              Icons
                                                  .bookmark_remove_rounded,
                                            ),
                                            color: AppColors.pink,
                                            tooltip:
                                                'Remover dos salvos',
                                          ),
                                        ],
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                      );
                    },
                  ),
                ),
              ],
            ),
        );
      },
    );
  }
}
