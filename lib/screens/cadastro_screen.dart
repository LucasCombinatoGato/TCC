import 'package:flutter/material.dart';
import '../widgets/custom_text_field.dart';
import '../widgets/custom_button.dart';
import '../utils/constants.dart';
import '../utils/app_routes.dart';
import '../app_state.dart';
import '../services/localidade_service.dart';

class CadastroScreen extends StatefulWidget {
  const CadastroScreen({super.key});

  @override
  State<CadastroScreen> createState() => _CadastroScreenState();
}

class _CadastroScreenState extends State<CadastroScreen> {
  final TextEditingController cpfController = TextEditingController();
  final TextEditingController nomeController = TextEditingController();
  final TextEditingController emailController = TextEditingController();
  final TextEditingController senhaController = TextEditingController();
  final TextEditingController bairroController = TextEditingController();

  final LocalidadeService localidadeService = LocalidadeService();

  List<Map<String, dynamic>> estados = [];
  List<Map<String, dynamic>> cidades = [];

  String? estadoSelecionado;
  String? cidadeSelecionada;
  final List<int> tematicasSelecionadas = [];

  bool carregandoEstados = true;
  bool carregandoCidades = false;
  bool enviando = false;

  @override
  void initState() {
    super.initState();
    carregarEstados();
    if (AppState.instance.tematicas.isEmpty) {
      AppState.instance.carregarTematicas();
    }
  }

  Future<void> carregarEstados() async {
    try {
      final resultado = await localidadeService.buscarEstados();
      if (!mounted) return;
      setState(() {
        estados = resultado;
        carregandoEstados = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() => carregandoEstados = false);
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Não foi possível carregar os estados.')),
      );
    }
  }

  Future<void> selecionarEstado(String sigla) async {
    setState(() {
      estadoSelecionado = sigla;
      cidadeSelecionada = null;
      cidades = [];
      carregandoCidades = true;
    });

    try {
      final resultado = await localidadeService.buscarCidades(sigla);
      if (!mounted) return;
      setState(() {
        cidades = resultado;
        carregandoCidades = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() => carregandoCidades = false);
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Não foi possível carregar as cidades.')),
      );
    }
  }

  Future<void> cadastrar() async {
    if (cpfController.text.trim().isEmpty ||
        nomeController.text.trim().isEmpty ||
        emailController.text.trim().isEmpty ||
        senhaController.text.isEmpty ||
        estadoSelecionado == null ||
        cidadeSelecionada == null ||
        bairroController.text.trim().isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Preencha todos os campos.')),
      );
      return;
    }

    if (senhaController.text.length < 6) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('A senha deve ter pelo menos 6 caracteres.')),
      );
      return;
    }

    setState(() => enviando = true);
    final ok = await AppState.instance.cadastrar(
      cpf: cpfController.text,
      nome: nomeController.text,
      email: emailController.text,
      senha: senhaController.text,
      estado: estadoSelecionado!,
      cidade: cidadeSelecionada!,
      bairro: bairroController.text,
      tematicasPreferidasIds: tematicasSelecionadas,
    );
    if (!mounted) return;
    setState(() => enviando = false);

    if (!ok) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(
            AppState.instance.erro ?? 'Não foi possível concluir o cadastro.',
          ),
        ),
      );
      return;
    }

    Navigator.pushNamedAndRemoveUntil(
      context,
      AppRoutes.home,
      (_) => false,
    );
  }

  Widget campoDropdown({
    required String label,
    required String hint,
    required IconData icon,
    required String? valor,
    required List<Map<String, dynamic>> itens,
    required String chave,
    required Function(String?) onChanged,
    bool habilitado = true,
  }) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          label,
          style: const TextStyle(
            fontSize: 14,
            fontWeight: FontWeight.w600,
            color: AppColors.text,
          ),
        ),
        const SizedBox(height: 8),
        DropdownButtonFormField<String>(
          initialValue: valor,
          isExpanded: true,
          hint: Text(hint),
          icon: const Icon(
            Icons.keyboard_arrow_down_rounded,
            color: AppColors.primary,
          ),
          decoration: InputDecoration(
            prefixIcon: Icon(icon, color: AppColors.primary),
            filled: true,
            fillColor: Colors.white,
            contentPadding: const EdgeInsets.symmetric(
              horizontal: 16,
              vertical: 14,
            ),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(14),
              borderSide: BorderSide(
                color: AppColors.secondary.withValues(alpha: 0.3),
              ),
            ),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(14),
              borderSide: BorderSide(
                color: AppColors.secondary.withValues(alpha: 0.3),
              ),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(14),
              borderSide: const BorderSide(
                color: AppColors.primary,
                width: 1.5,
              ),
            ),
          ),
          items: itens.map((item) {
            return DropdownMenuItem<String>(
              value: item[chave].toString(),
              child: Text(item[chave].toString()),
            );
          }).toList(),
          onChanged: habilitado ? onChanged : null,
        ),
      ],
    );
  }

  @override
  void dispose() {
    cpfController.dispose();
    nomeController.dispose();
    emailController.dispose();
    senhaController.dispose();
    bairroController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 28, vertical: 25),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              IconButton(
                onPressed: () => Navigator.pop(context),
                icon: const Icon(
                  Icons.arrow_back_ios_new,
                  color: AppColors.primary,
                ),
              ),
              const SizedBox(height: 15),
              Center(
                child: Column(
                  children: [
                    Container(
                      width: 85,
                      height: 85,
                      decoration: BoxDecoration(
                        color: AppColors.primary,
                        borderRadius: BorderRadius.circular(26),
                      ),
                      child: const Icon(
                        Icons.event_available_rounded,
                        color: Colors.white,
                        size: 45,
                      ),
                    ),
                    const SizedBox(height: 12),
                    const Text(
                      'camora',
                      style: TextStyle(
                        fontSize: 34,
                        fontWeight: FontWeight.bold,
                        color: AppColors.primary,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 35),
              const Text(
                'Crie sua conta',
                style: TextStyle(
                  fontSize: 28,
                  fontWeight: FontWeight.bold,
                  color: AppColors.primary,
                ),
              ),
              const SizedBox(height: 8),
              const Text(
                'Faça parte e descubra eventos perto de você.',
                style: TextStyle(fontSize: 15, color: AppColors.text),
              ),
              const SizedBox(height: 28),
              CustomTextField(
                label: 'CPF',
                hint: '000.000.000-00',
                controller: cpfController,
                keyboardType: TextInputType.number,
                icon: Icons.badge_outlined,
              ),
              const SizedBox(height: 18),
              CustomTextField(
                label: 'Nome',
                hint: 'Digite seu nome',
                controller: nomeController,
                icon: Icons.person_outline,
              ),
              const SizedBox(height: 18),
              CustomTextField(
                label: 'E-mail',
                hint: 'Digite seu e-mail',
                controller: emailController,
                keyboardType: TextInputType.emailAddress,
                icon: Icons.email_outlined,
              ),
              const SizedBox(height: 18),
              CustomTextField(
                label: 'Senha',
                hint: 'Crie uma senha (mín. 6 caracteres)',
                controller: senhaController,
                obscureText: true,
                icon: Icons.lock_outline,
              ),
              const SizedBox(height: 28),
              const Text(
                'Onde você está?',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.bold,
                  color: AppColors.primary,
                ),
              ),
              const SizedBox(height: 15),
              carregandoEstados
                  ? const Center(
                      child: CircularProgressIndicator(color: AppColors.primary),
                    )
                  : campoDropdown(
                      label: 'Estado',
                      hint: 'Selecione seu estado',
                      icon: Icons.map_outlined,
                      valor: estadoSelecionado,
                      itens: estados,
                      chave: 'sigla',
                      onChanged: (valor) {
                        if (valor != null) {
                          selecionarEstado(valor);
                        }
                      },
                    ),
              const SizedBox(height: 18),
              campoDropdown(
                label: 'Cidade',
                hint: carregandoCidades
                    ? 'Carregando cidades...'
                    : 'Selecione sua cidade',
                icon: Icons.location_city_outlined,
                valor: cidadeSelecionada,
                itens: cidades,
                chave: 'nome',
                habilitado: estadoSelecionado != null &&
                    !carregandoCidades &&
                    cidades.isNotEmpty,
                onChanged: (valor) {
                  setState(() => cidadeSelecionada = valor);
                },
              ),
              const SizedBox(height: 18),
              CustomTextField(
                label: 'Bairro',
                hint: 'Digite seu bairro',
                controller: bairroController,
                icon: Icons.location_on_outlined,
              ),
              const SizedBox(height: 22),
              AnimatedBuilder(
                animation: AppState.instance,
                builder: (context, _) {
                  final tematicas = AppState.instance.tematicas;
                  if (tematicas.isEmpty) return const SizedBox.shrink();
                  return Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        'Temáticas de interesse',
                        style: TextStyle(
                          fontSize: 16,
                          fontWeight: FontWeight.bold,
                          color: AppColors.primary,
                        ),
                      ),
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 8,
                        runSpacing: 8,
                        children: tematicas.map((t) {
                          final id = t.id;
                          if (id == null) return const SizedBox.shrink();
                          final selected = tematicasSelecionadas.contains(id);
                          return FilterChip(
                            label: Text(t.nome),
                            selected: selected,
                            onSelected: (v) {
                              setState(() {
                                if (v) {
                                  tematicasSelecionadas.add(id);
                                } else {
                                  tematicasSelecionadas.remove(id);
                                }
                              });
                            },
                          );
                        }).toList(),
                      ),
                    ],
                  );
                },
              ),
              const SizedBox(height: 30),
              enviando
                  ? const Center(
                      child: CircularProgressIndicator(color: AppColors.orange),
                    )
                  : CustomButton(
                      text: 'Criar conta',
                      onPressed: cadastrar,
                      color: AppColors.orange,
                      textColor: Colors.white,
                    ),
              const SizedBox(height: 20),
              Center(
                child: TextButton(
                  onPressed: () => Navigator.pop(context),
                  child: RichText(
                    text: const TextSpan(
                      style: TextStyle(color: AppColors.text, fontSize: 15),
                      children: [
                        TextSpan(text: 'Já possui uma conta? '),
                        TextSpan(
                          text: 'Entrar',
                          style: TextStyle(
                            fontWeight: FontWeight.bold,
                            color: AppColors.secondary,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 15),
              Center(
                child: Text(
                  'CAMORA • DESCUBRA • CONECTE-SE',
                  style: TextStyle(
                    fontSize: 11,
                    letterSpacing: 1.3,
                    color: AppColors.secondary.withValues(alpha: 0.7),
                    fontWeight: FontWeight.w600,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
