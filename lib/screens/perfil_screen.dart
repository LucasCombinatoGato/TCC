
import 'package:flutter/material.dart';

import '../utils/constants.dart';
import '../utils/app_routes.dart';
import '../app_state.dart';
import '../services/localidade_service.dart';

class PerfilScreen extends StatelessWidget {
  const PerfilScreen({super.key});

  void editarDadosPessoais(BuildContext context) {
    final usuario = AppState.instance.usuarioLogado;

    if (usuario == null) return;

    final nomeController = TextEditingController(text: usuario.nome);
    final emailController = TextEditingController(text: usuario.email);

    showDialog(
      context: context,
      builder: (dialogContext) {
        return AlertDialog(
          title: const Text('Dados pessoais'),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: nomeController,
                decoration: const InputDecoration(labelText: 'Nome'),
              ),
              const SizedBox(height: 15),
              TextField(
                controller: emailController,
                keyboardType: TextInputType.emailAddress,
                decoration: const InputDecoration(labelText: 'E-mail'),
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext),
              child: const Text('Cancelar'),
            ),
            ElevatedButton(
              onPressed: () {
                final nome = nomeController.text.trim();
                final email = emailController.text.trim();

                if (nome.isEmpty || email.isEmpty) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                      content: Text('Preencha todos os campos.'),
                    ),
                  );
                  return;
                }

                AppState.instance.atualizarUsuario(nome, email);

                Navigator.pop(dialogContext);
              },
              child: const Text('Salvar'),
            ),
          ],
        );
      },
    );
  }

  Future<void> editarLocalizacao(BuildContext context) async {
    final usuario = AppState.instance.usuarioLogado;

    if (usuario == null) return;

    final service = LocalidadeService();

    List<Map<String, dynamic>> estados = [];
    List<Map<String, dynamic>> cidades = [];

    String? estadoSelecionado;
    String? cidadeSelecionada;

    final bairroController =
        TextEditingController(text: usuario.bairro ?? '');

    bool carregandoEstados = true;
    bool carregandoCidades = false;
    String? erro;

    try {
      estados = await service.buscarEstados();

      final estadoAtual = usuario.estado?.trim();

      if (estadoAtual != null && estadoAtual.isNotEmpty) {
        final encontrado = estados.where(
          (estado) =>
              estado['sigla'].toString().toUpperCase() ==
                  estadoAtual.toUpperCase() ||
              estado['nome'].toString().toLowerCase() ==
                  estadoAtual.toLowerCase(),
        );

        if (encontrado.isNotEmpty) {
          estadoSelecionado = encontrado.first['sigla'];

          cidades = await service.buscarCidades(estadoSelecionado!);

          final cidadeAtual = usuario.cidade?.trim();

          if (cidadeAtual != null && cidadeAtual.isNotEmpty) {
            final cidadeEncontrada = cidades.where(
              (cidade) =>
                  cidade['nome'].toString().toLowerCase() ==
                  cidadeAtual.toLowerCase(),
            );

            if (cidadeEncontrada.isNotEmpty) {
              cidadeSelecionada = cidadeEncontrada.first['nome'];
            }
          }
        }
      }
    } catch (e) {
      erro = 'Não foi possível carregar a localização.';
    }

    carregandoEstados = false;

    if (!context.mounted) return;

    showDialog(
      context: context,
      builder: (dialogContext) {
        return StatefulBuilder(
          builder: (contextDialog, setDialogState) {
            return AlertDialog(
              title: const Text('Localização'),
              content: SingleChildScrollView(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    if (erro != null)
                      Padding(
                        padding: const EdgeInsets.only(bottom: 15),
                        child: Text(
                          erro!,
                          style: const TextStyle(color: Colors.red),
                        ),
                      ),

                    if (carregandoEstados)
                      const Padding(
                        padding: EdgeInsets.all(20),
                        child: CircularProgressIndicator(),
                      )
                    else
                      DropdownButtonFormField<String>(
                        value: estadoSelecionado,
                        isExpanded: true,
                        decoration: const InputDecoration(
                          labelText: 'Estado',
                        ),
                        items: estados.map((estado) {
                          return DropdownMenuItem<String>(
                            value: estado['sigla'].toString(),
                            child: Text(
                              '${estado['sigla']} - ${estado['nome']}',
                            ),
                          );
                        }).toList(),
                        onChanged: (valor) async {
                          if (valor == null) return;

                          setDialogState(() {
                            estadoSelecionado = valor;
                            cidadeSelecionada = null;
                            cidades = [];
                            carregandoCidades = true;
                          });

                          try {
                            final resultado =
                                await service.buscarCidades(valor);

                            setDialogState(() {
                              cidades = resultado;
                              carregandoCidades = false;
                              erro = null;
                            });
                          } catch (e) {
                            setDialogState(() {
                              carregandoCidades = false;
                              erro = 'Erro ao carregar cidades.';
                            });
                          }
                        },
                      ),

                    const SizedBox(height: 15),

                    if (carregandoCidades)
                      const CircularProgressIndicator()
                    else
                      DropdownButtonFormField<String>(
                        value: cidadeSelecionada,
                        isExpanded: true,
                        decoration: const InputDecoration(
                          labelText: 'Cidade',
                        ),
                        items: cidades.map((cidade) {
                          return DropdownMenuItem<String>(
                            value: cidade['nome'].toString(),
                            child: Text(cidade['nome'].toString()),
                          );
                        }).toList(),
                        onChanged: estadoSelecionado == null
                            ? null
                            : (valor) {
                                setDialogState(() {
                                  cidadeSelecionada = valor;
                                });
                              },
                      ),

                    const SizedBox(height: 15),

                    TextField(
                      controller: bairroController,
                      decoration: const InputDecoration(
                        labelText: 'Bairro',
                        hintText: 'Digite seu bairro',
                      ),
                    ),
                  ],
                ),
              ),
              actions: [
                TextButton(
                  onPressed: () {
                    Navigator.pop(dialogContext);
                  },
                  child: const Text('Cancelar'),
                ),
                ElevatedButton(
                  onPressed: estadoSelecionado == null ||
                          cidadeSelecionada == null
                      ? null
                      : () {
                          final estado = estados.firstWhere(
                            (item) =>
                                item['sigla'] == estadoSelecionado,
                          );

                          AppState.instance.atualizarUsuario(
                            usuario.nome,
                            usuario.email,
                            estado: estado['sigla'].toString(),
                            cidade: cidadeSelecionada!,
                            bairro: bairroController.text.trim(),
                          );

                          Navigator.pop(dialogContext);
                        },
                  child: const Text('Salvar'),
                ),
              ],
            );
          },
        );
      },
    );
  }

  void editarPreferencias(BuildContext context) {
    final appState = AppState.instance;
    final tematicas = appState.tematicas;

    final selecionadas = List<int>.from(appState.preferencias);

    showDialog(
      context: context,
      builder: (dialogContext) {
        return StatefulBuilder(
          builder: (contextDialog, setDialogState) {
            return AlertDialog(
              title: const Text('Suas preferências'),
              content: SizedBox(
                width: double.maxFinite,
                child: SingleChildScrollView(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Text(
                        'Escolha as temáticas dos eventos que mais gosta.',
                      ),
                      const SizedBox(height: 15),

                      ...tematicas.map((tematica) {
                        final id = tematica.id;

                        if (id == null) {
                          return const SizedBox.shrink();
                        }

                        return CheckboxListTile(
                          contentPadding: EdgeInsets.zero,
                          activeColor: AppColors.primary,
                          title: Text(tematica.nome),
                          value: selecionadas.contains(id),
                          onChanged: (valor) {
                            setDialogState(() {
                              if (valor == true) {
                                selecionadas.add(id);
                              } else {
                                selecionadas.remove(id);
                              }
                            });
                          },
                        );
                      }),
                    ],
                  ),
                ),
              ),
              actions: [
                TextButton(
                  onPressed: () {
                    Navigator.pop(dialogContext);
                  },
                  child: const Text('Cancelar'),
                ),
                ElevatedButton(
                  onPressed: () {
                    final atuais =
                        List<int>.from(appState.preferencias);

                    for (final id in atuais) {
                      if (!selecionadas.contains(id)) {
                        appState.alternarPreferencia(id);
                      }
                    }

                    for (final id in selecionadas) {
                      if (!appState.preferencias.contains(id)) {
                        appState.alternarPreferencia(id);
                      }
                    }

                    Navigator.pop(dialogContext);

                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(
                        content: Text('Preferências salvas.'),
                      ),
                    );
                  },
                  child: const Text('Salvar'),
                ),
              ],
            );
          },
        );
      },
    );
  }

  void sair(BuildContext context) {
    AppState.instance.logout();

    Navigator.pushNamedAndRemoveUntil(
      context,
      AppRoutes.login,
      (_) => false,
    );
  }

  @override
  Widget build(BuildContext context) {
    final usuario = AppState.instance.usuarioLogado;

    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: AppColors.background,
        elevation: 0,
        title: const Text(
          'Meu perfil',
          style: TextStyle(
            color: AppColors.primary,
            fontWeight: FontWeight.bold,
          ),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            const SizedBox(height: 20),

            Container(
              width: 120,
              height: 120,
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                  colors: [
                    AppColors.primary,
                    AppColors.secondary,
                  ],
                ),
                shape: BoxShape.circle,
              ),
              child: const Icon(
                Icons.person_rounded,
                color: Colors.white,
                size: 65,
              ),
            ),

            const SizedBox(height: 20),

            Text(
              usuario?.nome ?? 'Meu perfil',
              textAlign: TextAlign.center,
              style: const TextStyle(
                fontSize: 25,
                fontWeight: FontWeight.bold,
                color: AppColors.primary,
              ),
            ),

            const SizedBox(height: 8),

            Text(
              usuario?.email ?? '',
              textAlign: TextAlign.center,
              style: const TextStyle(
                fontSize: 15,
                color: AppColors.text,
              ),
            ),

            const SizedBox(height: 35),

            _PerfilItem(
              icon: Icons.person_outline,
              titulo: 'Dados pessoais',
              subtitulo: 'Nome e informações da conta',
              onTap: () => editarDadosPessoais(context),
            ),

            _PerfilItem(
              icon: Icons.location_on_outlined,
              titulo: 'Localização',
              subtitulo: 'Estado, cidade e bairro',
              onTap: () => editarLocalizacao(context),
            ),

            _PerfilItem(
              icon: Icons.favorite_outline,
              titulo: 'Eventos salvos',
              subtitulo: 'Confira seus eventos favoritos',
              onTap: () {
                Navigator.pushNamed(
                  context,
                  AppRoutes.eventosSalvos,
                );
              },
            ),

            _PerfilItem(
              icon: Icons.notifications_none_rounded,
              titulo: 'Notificações',
              subtitulo: 'Confira suas notificações',
              onTap: () {
                Navigator.pushNamed(
                  context,
                  AppRoutes.notificacoes,
                );
              },
            ),

            _PerfilItem(
              icon: Icons.settings_outlined,
              titulo: 'Preferências',
              subtitulo: 'Personalize sua experiência',
              onTap: () => editarPreferencias(context),
            ),

            _PerfilItem(
              icon: Icons.logout_rounded,
              titulo: 'Sair da conta',
              subtitulo: 'Encerrar sua sessão',
              onTap: () => sair(context),
              cor: AppColors.pink,
            ),
          ],
        ),
      ),
    );
  }
}

class _PerfilItem extends StatelessWidget {
  final IconData icon;
  final String titulo;
  final String subtitulo;
  final VoidCallback onTap;
  final Color? cor;

  const _PerfilItem({
    required this.icon,
    required this.titulo,
    required this.subtitulo,
    required this.onTap,
    this.cor,
  });

  @override
  Widget build(BuildContext context) {
    final corItem = cor ?? AppColors.primary;

    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(18),
      child: Container(
        margin: const EdgeInsets.only(bottom: 14),
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(18),
        ),
        child: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: corItem.withOpacity(0.10),
                borderRadius: BorderRadius.circular(14),
              ),
              child: Icon(
                icon,
                color: corItem,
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
                    style: TextStyle(
                      fontWeight: FontWeight.bold,
                      fontSize: 15,
                      color: corItem,
                    ),
                  ),

                  const SizedBox(height: 5),

                  Text(
                    subtitulo,
                    style: const TextStyle(
                      fontSize: 13,
                      color: AppColors.text,
                    ),
                  ),
                ],
              ),
            ),

            Icon(
              Icons.arrow_forward_ios_rounded,
              size: 16,
              color: corItem,
            ),
          ],
        ),
      ),
    );
  }
}
