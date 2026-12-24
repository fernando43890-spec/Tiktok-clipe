# Reinos Esquecidos — desenvolvimento do RPG 3D

Jogo de fantasia medieval em terceira pessoa, desenvolvido para navegador mobile com Three.js.

## Direção visual
- Cavaleiro 3D detalhado, com rig e animações de idle, caminhada, corrida e combate.
- Floresta com árvores 3D texturizadas e instanciadas para reduzir o custo no celular.
- Fortaleza de fantasia em GLB, iluminação cinematográfica, neblina atmosférica e terreno irregular.
- Controles de toque, câmera de acompanhamento e HUD.

## Modelos e licenças
- Cavaleiro Plate Armour Knight: [Vinish.Dev](https://vinish.dev/free-3d-models/knights), licença CC BY 4.0. Crédito: Vinish.Dev.
- Pinheiro maduro 3D: [Innerscene](https://www.innerscene.com/tools/library/3d-parts/mature-scots-pine-tree-280307e1), licença CC0 1.0. Árvores de copa larga adicionais foram criadas proceduralmente para este projeto.
- Fortaleza Dark Fantasy: [Mint](https://mint.gg/free-3d-models/dark-fantasy-castle), licença CC0 1.0.
- Three.js e GLTFLoader: licença MIT.

## Testes
O workflow `.github/workflows/test-rpg.yml` abre o jogo em Chromium com viewport mobile, verifica os três modelos 3D, as animações do cavaleiro, o canvas WebGL e erros de execução, e guarda uma captura de tela.

## Observação
A qualidade final depende de validar a renderização real dos modelos no navegador do iPhone e continuar ajustando escala, orientação, materiais, câmera, desempenho e jogabilidade. O projeto não deve ser considerado pronto até passar por esses testes.
