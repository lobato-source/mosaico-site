# Continuidade do Mosaico 0.8.0

13 de dezembro de 2026 · AlcateIA · Rodolfo Lobato · AGPL-3.0-ou-posterior

[Downloads](https://lobato-source.github.io/mosaico-site/?v=080#arquivos) · [Guia e instalação da IA](https://lobato-source.github.io/mosaico-site/guia.html#lupi) · [Código da plataforma](https://github.com/lobato-source/plataforma-mosaico) · [Site](https://github.com/lobato-source/mosaico-site) · [Integridade desta edição](https://github.com/lobato-source/plataforma-mosaico/blob/main/docs/INTEGRIDADE-0.8.0.json)

## Atualização segura

1. Na instalação anterior, use a conta principal e abra **Ajustes → Cópias e acesso**. Exporte a cópia. Conclua as importações pendentes do celular.
2. Feche a aba e a janela de execução. Copie a pasta de dados para um local protegido. Extraia o ZIP 0.8.0 em uma pasta nova e execute **INSTALAR_MOSAICO.cmd** com a mesma conta do Windows.
3. Verifique a versão e confira uma turma, as notas e um anexo. Não restaure uma cópia sobre registros que já estejam presentes. O programa anterior e uma cópia do SQLite ficam guardados na atualização.
4. Use o novo caderno no celular. Ele continua aceitando o pacote protegido de uma aula no formato 1. A transferência de volta exige a instalação de origem.
5. A IA é opcional. Só depois de instalar o diário, feche o programa e execute **INSTALAR_IA_OPCIONAL.cmd** se desejar o módulo. O passo a passo completo está no guia.

## O que mudou

| Área | Comportamento |
| --- | --- |
| Acesso | A instalação oferece professor, estudante, administração, direção geral e adjunta, coordenação pedagógica e educacional, secretaria e rede. A conta principal continua administrando a própria instalação. Uma conta de estudante é separada. |
| Login | A seleção filtra vínculos autorizados pelo servidor. Com mais de um vínculo, use Trocar função. Sair tem texto e ícone. No caderno, a saída pede confirmação antes de limpar o rascunho. |
| Chamada | Uma caixa por tempo. Marcada significa presente. Desmarcada significa falta. A justificativa pode ficar pendente ou ser validada por quem tem essa atribuição. Na tela de intercorrências, a descrição é opcional. |
| Celular | Marcação direta na lista, inclusão de justificativa e confirmação coletiva das presenças restantes. A aula e o retorno permanecem protegidos. |
| Lupi | Roteiro e mapa na aula. Pauta no conselho, no acompanhamento e nos indicadores anuais. O estudante pode receber perguntas de estudo em uma aula publicada somente no modo local. A prévia antecede o envio. Copiar não grava nada no diário. |
| Recursos anteriores | Análise local de texto e preparação manual de uma solicitação ao ChatGPT preservadas. Ambas continuam funcionando sem o gateway. |

## Implementação e privacidade

- A base continua no esquema 4. As preferências do Lupi ficam na chave `ia:settings` da tabela local de configurações. Somente a administração da instalação pode alterá-las. Segredos cifrados usam AES-256-GCM e uma chave separada no diretório de dados. Não inclua essa pasta, a chave, o estado do gateway ou dados de escola em repositórios, chamados ou pacotes públicos.
- O conector `app/iaClient.mjs` usa /healthz, /v1/models e /v1/chat/completions. O modelo de destino é openclaw/default e o provedor é enviado em x-openclaw-model. A autenticação do gateway e a chave do provedor têm funções distintas. O modo gerenciado usa um processo separado e token temporário. Um gateway próprio deve manter suas credenciais de provedor.
- `app/ia-context.mjs` recompõe os dados a partir da visão autorizada no servidor. A conferência de perfil, turma, escola, período e revisão evita enviar uma prévia que mudou. A pauta usa contagens e média, sem nomes de alunos, relatos, textos de ata, anexos ou matrículas. Turmas pequenas e campos de texto livre exigem revisão humana.
- O gateway usa 127.0.0.1 e a porta 18789 por padrão. O diário mantém a porta 4873. O perfil isolado do instalador solicita ferramentas desativadas. A nuvem pode gerar custos e retenção pelo provedor. O Mosaico não deve ser exposto diretamente na internet.

## Validação e limites

- A suíte Node 24 inclui 84 testes anteriores e 12 novos. Cobre criação de perfis, permissões, chamada, Secretaria e administração, intercorrências, credenciais, portal do estudante, instalador e integração HTTP com um gateway simulado.
- No Chrome, foram exercitados o caderno com dados fictícios e a interface do diário com respostas simuladas, incluindo marcar uma falta, salvar os dois tempos, sair e copiar a sugestão do painel. A verificação do servidor foi feita separadamente, pela API local com base temporária.
- Permanecem pendentes a execução dos comandos no Windows x64, a geração com OpenClaw e um modelo real, a verificação da persistência do gateway na máquina de destino e o uso em celular físico. Não houve uso de chave real ou serviço pago. O teste de conexão verifica o serviço, sem gerar texto.
- Na homologação, conferir a instalação limpa e a atualização de 0.7.0, reabrir o atalho duas vezes, observar uma única instância da porta 18789, testar saída e troca de função, gravar e reabrir uma falta, transferir o caderno, testar a geração local com dados fictícios e verificar a desativação.

## Próxima entrega

Ler este arquivo e a [continuidade anterior](Continuidade_Mosaico_0.7.0.md), comparar os dois repositórios, testar a versão empacotada e os sete botões da página pública. Publicar somente código, documentação e pacotes limpos. Manter a entrega do MD individual, do guia, do programa, do caderno, do site e da orientação de publicação. Nenhum dado real de estudante é necessário para esses testes.

[OpenClaw · instalação](https://docs.openclaw.ai/install) · [Interface HTTP](https://docs.openclaw.ai/gateway/openai-http-api) · [Ollama](https://docs.openclaw.ai/providers/ollama) · [Gateway](https://docs.openclaw.ai/cli/gateway)
