# Reinos Esquecidos — desenvolvimento do RPG 3D

Jogo de fantasia medieval em terceira pessoa, desenvolvido para navegador mobile com Three.js.

## Direção visual
- Cavaleiro 3D detalhado, rigged, com animações de idle, caminhada e corrida; golpe de espada procedural.
- Floresta de pinheiros 3D da Mint, licença CC0 1.0, com fallback procedural e instanciamento para reduzir draw calls no celular.
- Lobisomem 3D como primeiro inimigo, com aproximação, barra de vida, dano ao jogador e combate por golpes de espada.
- Fortaleza medieval 3D CC0 da Mint, com fallback procedural próprio para manter a cena funcional mesmo sem conexão externa.
- Terreno irregular, caminho de terra, pedras, vegetação baixa, neblina, iluminação e HUD adaptado a telas móveis.
- Controles de toque, câmera de acompanhamento e painel de créditos.

## Modelos e licenças
- Cavaleiro Plate Armour Knight: [Vinish.Dev](https://vinish.dev/free-3d-models/knights), licença CC BY 4.0. Crédito: “Plate Armour Knight” by vinish.dev, CC BY 4.0. O modelo foi ajustado para o jogo.
- Pinheiros: [Mint](https://mint.gg/free-3d-models/pine-tree), licença CC0 1.0; fallback procedural próprio.
- Fortaleza Medieval Castle Fortress: [Mint](https://mint.gg/free-3d-models/medieval-castle-fortress), licença CC0 1.0; fallback procedural próprio.
- Lobisomem Werewolf Creature: [Mint](https://mint.gg/free-3d-models/werewolf-creature), licença CC0 1.0.
- Three.js e GLTFLoader: licença MIT.

## Testes
O workflow `.github/workflows/test-rpg.yml` abre o jogo em Chromium com viewport mobile, verifica o carregamento do cavaleiro, cenário e lobisomem, as animações, o canvas WebGL, movimentação por joystick, retorno do joystick ao soltar, acionamento do golpe e dano causado ao inimigo. Também guarda capturas da cena e da jogabilidade.

## Estado
O projeto continua em desenvolvimento. A versão só deve ser publicada para teste depois da inspeção visual das capturas e da aprovação dos testes de funcionamento e desempenho em tela móvel.
