# Continuidade da Plataforma Mosaico 0.7.0

**12 de dezembro de 2026 · AlcateIA · Rodolfo Lobato**

A versão de partida é a 0.6.1, de 4 de dezembro. O último código público consultado antes desta atualização foi [edbf0d2](https://github.com/lobato-source/plataforma-mosaico/commit/edbf0d2f572b73bf9f637ad60beeae60ad729204). A página de apresentação partiu de [30c2cbc](https://github.com/lobato-source/mosaico-site/commit/30c2cbce585ee6f27811297fff0cdb9c2028a99e). A identificação exata da distribuição fica em `Mosaico/VERSAO.txt` no ZIP e no [registro de integridade](https://github.com/lobato-source/plataforma-mosaico/blob/main/docs/INTEGRIDADE-0.7.0.json).

## O que compartilhar

| Material | Uso |
| --- | --- |
| [Página do Mosaico](https://lobato-source.github.io/mosaico-site/) | Único endereço para divulgação. Download do Windows, guia e acesso ao caderno. |
| `Mosaico_Local_0.7.0_Windows_x64.zip` | Programa e ambiente de execução. Serve para instalação nova e atualização. |
| `Mosaico_Site_Publico_0.7.0.zip` | Cópia da página pública com o pacote de instalação. O arquivo index.html fica na raiz. |
| [Guia do Mosaico](https://lobato-source.github.io/mosaico-site/guia.html) | Instalação, operação, atualização e uso no celular. A versão avulsa é Guia_Mosaico_Local_0.7.0.html. |
| [Caderno no celular](https://lobato-source.github.io/mosaico-site/caderno.html) | Aplicativo de uma aula. Disponível também como HTML autônomo dentro da instalação. |
| [Código-fonte](https://github.com/lobato-source/plataforma-mosaico) | Código AGPL v3 ou posterior, licenças de terceiros, testes, guia e notas. O ZIP de código do GitHub não traz node.exe. |

O pedido desta edição abre a distribuição pública do programa. A restrição anterior de convites deixa de reger o download. As permissões de cada instalação e os dados escolares permanecem sob o controle de seus responsáveis. A página antiga com convites não é necessária para a distribuição. Nenhum arquivo de turmas, anexo de aula, credencial ou assinatura de usuário integra o pacote público. O QR aponta para o site de divulgação e não identifica estudante ou documento.

## Atualizar com segurança

1. Na instalação anterior, abra **Ajustes → Cópias e acesso** com a conta principal. Exporte a cópia .json ou .mosaico e confira o arquivo em Downloads. Conclua importações pendentes antes de trocar de versão ou restaurar uma base.
2. Feche o programa e sua janela de execução. Copie também a pasta `%LOCALAPPDATA%\Mosaico\dados` para um local protegido. Esta cópia inclui configurações da instalação e deve ser tratada como confidencial.
3. Na mesma conta do Windows, extraia todo o novo ZIP em uma pasta vazia, entre em **Mosaico** e execute **INSTALAR_MOSAICO.cmd**. Abra o atalho, confirme a versão e entre com os dados anteriores.
4. Confira escolas, matrículas, uma chamada, notas e pelo menos um anexo. Se aparecer o cadastro inicial em lugar do login, feche e confira a pasta da instalação e a conta do Windows. Não restaure uma cópia sobre dados mais novos.
5. Se precisar voltar, feche o Mosaico e preserve também o estado atual. Use juntos o programa anterior e a cópia de dados anterior à atualização, em local separado. Um programa antigo pode ignorar campos novos.

## Conferência funcional

| Área | Comportamento a preservar |
| --- | --- |
| Rede | Excluir exige nome exato e revisão atual. O administrador exclui redes sem escolas, regras ou acessos. A administração e a secretaria da própria rede excluem escolas vazias. A instalação conserva a última escola e a última rede. |
| Estudantes | O docente pode lançar estudante em turma vinculada. A gestão edita cadastro, nome social e contatos. As listas usam o nome social, se informado. A mudança de situação atua sobre a matrícula inclusive nas demais disciplinas. O histórico permanece consultável. Cancelamento é reversível. |
| Avaliações | O plano é único por turma, componente, ano e período. A escala vem da política da escola ou rede. A data individual substitui a da turma. Antes de aplicar um modelo a notas antigas, confira a ordem dos instrumentos. Nota zero difere de campo vazio. Uma incompatibilidade cancela o lote. |
| Aula | Nova aula no painel direito. Tipo de intercorrência obrigatório, descrição opcional e lista com rolagem independente. |
| Documentos | Relatórios e atas recebem a assinatura da conta após conferência. Emissão avulsa em PDF ou Word pode receber a assinatura no momento do download. A imagem já aplicada permanece junto do documento. Planilhas e CSV servem para dados. A imagem e o registro de conta não usam certificado digital. |
| Celular | Um pacote por aula, vinculado à instalação, à conta, à função e à escola. Funciona por transferência de arquivos. Não há atualização simultânea da base. |

## Percurso no celular

1. Prepare a aula e, se necessário, as avaliações. Entre em **Turmas → Caderno no celular**. Baixe o HTML e leve-o ao aparelho. Em navegador que bloqueie arquivos HTML locais, abra o caderno pelo site enquanto houver conexão e mantenha a aba aberta.
2. Escolha a aula. Baixe o JSON e guarde o código de cinco blocos separado do arquivo. Copie o JSON para o aparelho por meio autorizado.
3. No celular, digite o código e abra o pacote. Faça a chamada, registre intercorrências e lance notas. A Educação Infantil continua descritiva. O rascunho local é opcional e há um por navegador e origem. Guarde o código para reabrir o rascunho. Confira a compatibilidade do aparelho antes de levar uma turma real.
4. Revise **Retorno**, confirme eventuais cancelamentos e exporte. Cancelar retira os novos lançamentos daquele estudante do caderno. A exportação encerra a edição. É possível baixar de novo o mesmo retorno.
5. No computador de origem, importe o JSON do retorno. Confira os nomes e os lançamentos antes de confirmar. O sistema detecta repetição e mudanças concorrentes. Havendo conflito, preserve o caderno para conferência manual, resolva as divergências e emita novo pacote para continuar.
6. Após conferir tudo, limpe o caderno e os arquivos de transferência. Restauração de base invalida os pacotes pendentes. O código abre dados da turma. Restrinja o acesso a ele e aos aparelhos.

## Registro técnico e validação

- Base SQLite, esquema 4. Os campos opcionais socialName, assessmentPlans, specification, date, dateOverride e image preservam a leitura dos registros antigos. A imagem privada de cada conta e as chaves de transferência ficam separadas no banco local. As imagens de documentos assinados fazem parte da cópia dos registros. Uma instalação nova exige configurar novamente a assinatura pessoal.
- O servidor aplica as mesmas regras na conferência e na transação de importação. Os pacotes e o rascunho opcional usam AES-GCM. O conteúdo do celular não inclui lista de matrículas, telefones, contatos dos responsáveis ou o banco integral. Um arquivo ainda pode conter dados pessoais nas observações.
- Foram executados 84 testes com resultado positivo no Node.js 24 em Linux. Os casos novos cobrem autorização docente, cancelamento e reativação, alteração de datas, preservação de zeros, lotes, alterações concorrentes, transferências, exclusões, relatórios e assinatura. No Chrome foi exercitado o fluxo do caderno com dados fictícios e arquivo protegido. O executável Windows e o atalho PowerShell exigem teste nativo. Android e iOS físicos continuam sem validação nesta entrega.
- Para reproduzir os testes, abra a pasta do código com Node.js 24 e execute `node --test`. Os testes usam diretórios temporários. Nunca teste com o banco escolar de produção.
- Na próxima atualização, consulte o [histórico anterior](https://github.com/lobato-source/plataforma-mosaico/blob/main/docs/Continuidade_Mosaico_0.6.1.md), este MD, os commits do código e do site e as decisões mais recentes do responsável. Mantenha o histórico particular de turmas fora da publicação. Entregue novamente o MD, o guia, o ZIP Windows e o site, com os resultados reais dos testes e as somas de integridade.

