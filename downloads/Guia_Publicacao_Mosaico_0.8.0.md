# Publicação do Mosaico 0.8.0

13 de dezembro de 2026

Divulgue **[https://lobato-source.github.io/mosaico-site/](https://lobato-source.github.io/mosaico-site/)**. A página funciona sem login e reúne o download para Windows, o guia, o caderno e a campanha. O servidor do diário e o banco escolar ficam no computador que instalou o programa.

## Conferir a página antes de divulgar

1. No navegador, abra uma janela privativa. No Chrome e no Edge, pressione **Ctrl + Shift + N**.
2. Cole o endereço acima. Confira o botão **Baixar para Windows**. Clique uma vez e aguarde o download.
3. Pressione **Ctrl + J**. Localize **Mosaico_Local_0.8.0_Windows_x64.zip**. Abra a pasta, clique com o botão direito no arquivo e selecione **Extrair tudo**.
4. Abra a pasta extraída, depois **Mosaico**. Confira **INSTALAR_MOSAICO.cmd**, **COMECE-AQUI.txt** e **runtime/node.exe**. Para atualizar uma instalação, faça a cópia de segurança descrita no [guia](https://lobato-source.github.io/mosaico-site/guia.html#atualizar).
5. No celular, abra o mesmo endereço e escolha o caderno. Para experimentar, use uma instalação de demonstração e cadastros fictícios.

## Conferir a página de arquivos

Abra [Arquivos para baixar](https://lobato-source.github.io/mosaico-site/?v=080#arquivos). Confira seis downloads individuais e o botão do conjunto. O instalador opcional da IA está dentro do pacote de Windows. Não é preciso publicar credenciais, arquivos de configuração da máquina ou bases locais para instalar. Abra o ZIP e leia o guia antes de executar comandos.

A página ao vivo distribui os pacotes em partes e confere o SHA-256 no navegador. A cópia portátil do site traz o instalador inteiro e links diretos para o programa e os documentos. O próprio arquivo de distribuição do site e o conjunto completo estão disponíveis na página oficial. Preserve a publicação atual ao atualizar os arquivos de uma versão.

## Onde manter cada parte

| Local | Conteúdo |
| --- | --- |
| [mosaico-site](https://github.com/lobato-source/mosaico-site) | Apresentação, privacidade, guia, caderno e arquivos para baixar. |
| [plataforma-mosaico](https://github.com/lobato-source/plataforma-mosaico) | Código, documentação, licenças e testes. |
| Computador da escola ou do professor | Banco, anexos, senhas, assinaturas, cópias e arquivos das turmas. |

## Manter o endereço da página

1. Entre no [repositório do site](https://github.com/lobato-source/mosaico-site) com a conta mantenedora. Não é preciso criar outro repositório.
2. Em **Settings → Pages**, confira a origem configurada. Para publicação pela raiz da ramificação, a seleção é **Deploy from a branch → main → / (root)**. Se já funciona, mantenha a configuração.
3. Para repor a edição a partir do ZIP público, extraia-o em uma pasta separada. Confira que index.html, styles.css, site.js, privacidade.html, guia.html, caderno.html, favicon.svg e as pastas assets e downloads estão juntos na raiz.
4. Para arquivos grandes, use **GitHub Desktop**. Entre com a conta mantenedora, escolha **File → Clone repository**, selecione **lobato-source/mosaico-site**, escolha uma pasta nova e confirme **Clone**. Se já usa uma cópia local, selecione o repositório, use **Fetch origin** e depois **Pull origin** quando aparecer.
5. Em **Repository → Show in Explorer**, abra a pasta local. Copie para ela os arquivos da edição pública extraída. Mantenha o index.html diretamente na raiz. Preserve os arquivos do Git e a documentação. Nunca copie a pasta de dados do Windows.
6. Volte ao GitHub Desktop. Em **Changes**, confira cada caminho. Se aparecer banco, cópia, lista de estudantes, chave, retorno de celular ou imagem pessoal, retire esse material da pasta pública antes de prosseguir.
7. Em **Summary**, escreva a versão da atualização. Clique em **Commit to main** e depois **Push origin**. No GitHub, abra **Actions** e aguarde a conclusão da publicação do Pages.
8. Abra novamente a janela privativa e repita a conferência. Em caso de falha, confira a versão no arquivo index.html, o caminho de downloads e o resultado em Actions. Se necessário, use **History** no Desktop, selecione a alteração e escolha **Revert changes in commit**. Revise e envie a reversão. Uma reversão do site não altera os registros de nenhuma instalação.

Uma escola que queira usar a mesma base simultaneamente pela internet precisa de uma implantação própria com autenticação, controle de acesso, cópias e suporte. O site público distribui o programa. Não publique a pasta de dados nem exponha a porta do servidor local à internet.

