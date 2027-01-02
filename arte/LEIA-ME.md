# Como a arte do perfil é feita

Cada animação é desenhada quadro a quadro em JavaScript e vira GIF com Python. Nada de editor de imagem.

- `base.js`: as peças, como a fonte de pixel com acentos e as caixas de texto.
- `boneco.js`: o mini-Erickson, o mesmo do [portfólio](https://erickson45.github.io/Meu-Portifolio/).
- `batalha.js`, `ficha.js` e `inventario.js`: as três cenas.

Para gerar de novo, dentro desta pasta (precisa do Pillow e do Microsoft Edge no Windows):

```bash
python gera.py batalha
```
