# Selvi · Medicina em jogo

[Abrir a plataforma](https://jvferreirarocha-commits.github.io/selvi/)

Estude anatomia por região. Toque nos nomes para ver as estruturas destacadas, alterne entre duas vistas e pratique em três rodadas. Na primeira, reescreva a palavra. Na segunda, complete as letras que faltam. Na terceira, responda sem iniciais.

O progresso fica no navegador, separado por dispositivo e endereço.

## Desenvolvimento

O site é estático e não requer instalação de pacotes. Para testar, execute `python3 -m http.server 8000` na raiz e acesse http://localhost:8000.

O GitHub Pages publica a raiz da branch main. Os arquivos do aplicativo correspondem à pasta dist do projeto Selvi no GPT Sites. Consulte [AGENTS.md](AGENTS.md) para manter as duas publicações alinhadas.

## Créditos

Vistas anatômicas em WebP geradas com modelos [BodyParts3D 4.3](https://github.com/olivercase/body_parts_3d_api) © Database Center for Life Science. As adaptações de cor, enquadramento e iluminação dessas vistas são disponibilizadas sob [CC BY-SA 2.1 Japão](https://creativecommons.org/licenses/by-sa/2.1/jp/).
