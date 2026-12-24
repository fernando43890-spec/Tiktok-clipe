# Reinos Esquecidos — desenvolvimento do RPG 3D

Jogo de fantasia medieval em terceira pessoa, desenvolvido para navegador mobile com Three.js.

## Direção visual
- Cavaleiro 3D detalhado, rigged, com animações de idle, caminhada e corrida; golpe de espada procedural.
- Floresta de pinheiros gerados por geometria 3D e instanciados para reduzir draw calls no celular.
- Fortaleza medieval construída com geometria 3D própria, torres, muralhas, ameias, portão e bandeiras.
- Terreno irregular, caminho de terra, pedras, vegetação baixa, neblina, iluminação e HUD adaptado a telas móveis.
- Controles de toque, câmera de acompanhamento e painel de créditos.

## Modelos e licenças
- Cavaleiro Plate Armour Knight: [Vinish.Dev](https://vinish.dev/free-3d-models/knights), licença CC BY 4.0. Crédito: “Plate Armour Knight” by vinish.dev, CC BY 4.0. O modelo foi ajustado para o jogo.
- Pinheiros e fortaleza: geometria procedural original do projeto.
- Three.js e GLTFLoader: licença MIT.

## Testes
O workflow `.github/workflows/test-rpg.yml` abre o jogo em Chromium com viewport mobile, verifica o carregamento do cavaleiro e do cenário, as animações, o canvas WebGL, movimentação por joystick, retorno do joystick ao soltar e acionamento do golpe. Também guarda capturas da cena e da jogabilidade.

## Estado
O projeto continua em desenvolvimento. A versão só deve ser publicada para teste depois da inspeção visual das capturas e da aprovação dos testes de funcionamento e desempenho em tela móvel.
