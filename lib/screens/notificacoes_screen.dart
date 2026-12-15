
import 'package:flutter/material.dart';
import '../utils/constants.dart';
import '../app_state.dart';
import '../models/notificacao.dart';

class NotificacoesScreen extends StatelessWidget {
  const NotificacoesScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = AppState.instance;

    return AnimatedBuilder(
      animation: appState,
      builder: (context, child) {
        final notificacoes = appState.notificacoes;

        return Scaffold(
          backgroundColor: AppColors.background,
          appBar: AppBar(
            backgroundColor: AppColors.background,
            elevation: 0,
            title: const Text(
              'Notificações',
              style: TextStyle(
                color: AppColors.primary,
                fontWeight: FontWeight.bold,
              ),
            ),
            actions: [
              if (notificacoes.any((notificacao) => !notificacao.lida))
                TextButton(
                  onPressed: appState.marcarTodasNotificacoesComoLidas,
                  child: const Text(
                    'Ler todas',
                    style: TextStyle(
                      color: AppColors.secondary,
                    ),
                  ),
                ),
            ],
          ),
          body: notificacoes.isEmpty
              ? _telaVazia()
              : ListView.builder(
                  padding: const EdgeInsets.all(16),
                  itemCount: notificacoes.length,
                  itemBuilder: (context, index) {
                    final notificacao = notificacoes[index];

                    return _cardNotificacao(
                      notificacao,
                      index,
                      appState,
                    );
                  },
                ),
        );
      },
    );
  }

  Widget _telaVazia() {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              padding: const EdgeInsets.all(30),
              decoration: BoxDecoration(
                color: AppColors.secondary.withValues(alpha: 0.10),
                shape: BoxShape.circle,
              ),
              child: const Icon(
                Icons.notifications_none_rounded,
                size: 70,
                color: AppColors.secondary,
              ),
            ),
            const SizedBox(height: 25),
            const Text(
              'Tudo tranquilo por aqui!',
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: 23,
                fontWeight: FontWeight.bold,
                color: AppColors.primary,
              ),
            ),
            const SizedBox(height: 12),
            const Text(
              'Quando houver novidades sobre eventos ou sua conta, '
              'elas aparecerão aqui.',
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: 15,
                color: AppColors.text,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _cardNotificacao(
    Notificacao notificacao,
    int index,
    AppState appState,
  ) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      color: notificacao.lida
          ? Colors.white
          : AppColors.secondary.withValues(alpha: 0.08),
      elevation: 1,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
      ),
      child: InkWell(
        borderRadius: BorderRadius.circular(16),
        onTap: () {
          if (!notificacao.lida) {
            appState.marcarNotificacaoComoLida(index);
          }
        },
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: AppColors.secondary.withValues(alpha: 0.12),
                  shape: BoxShape.circle,
                ),
                child: Icon(
                  Icons.notifications_active_outlined,
                  color: AppColors.secondary,
                  size: 26,
                ),
              ),
              const SizedBox(width: 14),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(
                          child: Text(
                            notificacao.titulo,
                            style: TextStyle(
                              fontWeight: notificacao.lida
                                  ? FontWeight.normal
                                  : FontWeight.bold,
                              fontSize: 16,
                              color: AppColors.primary,
                            ),
                          ),
                        ),
                        if (!notificacao.lida)
                          Container(
                            width: 9,
                            height: 9,
                            margin: const EdgeInsets.only(top: 5),
                            decoration: const BoxDecoration(
                              color: AppColors.orange,
                              shape: BoxShape.circle,
                            ),
                          ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    Text(
                      notificacao.mensagem,
                      style: const TextStyle(
                        color: AppColors.text,
                        fontSize: 14,
                      ),
                    ),
                    if (notificacao.data != null &&
                        notificacao.data!.isNotEmpty) ...[
                      const SizedBox(height: 10),
                      Text(
                        notificacao.data!,
                        style: TextStyle(
                          color: AppColors.text.withValues(alpha: 0.65),
                          fontSize: 12,
                        ),
                      ),
                    ],
                    if (!notificacao.lida) ...[
                      const SizedBox(height: 8),
                      const Text(
                        'Toque para marcar como lida',
                        style: TextStyle(
                          color: AppColors.secondary,
                          fontSize: 12,
                        ),
                      ),
                    ],
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
