# Snake com Controle Remoto via Celular

Um jogo da cobrinha que roda no navegador do **notebook** e pode ser controlado pelo **celular** usando uma página de controle separada, via WebSocket (Socket.IO).

## 📦 Requisitos
- Node.js (>= 14)
- Rede local compartilhada entre notebook e celular (mesma Wi-Fi ou cabo)

## 🚀 Como executar

1. Clone ou copie este projeto para uma pasta local.
2. No terminal, dentro da pasta do projeto, instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor:
   ```bash
   npm start
   ```
4. Descubra o IP local do notebook:
   - **Windows:** `ipconfig` → anote o `Endereço IPv4`
   - **Linux/Mac:** `ifconfig` ou `ip addr` → anote o `inet` da sua rede Wi-Fi

5. Acesse no **notebook**:
   ```
   http://localhost:3000
   ```
   ou
   ```
   http://<IP_DO_NOTEBOOK>:3000
   ```

6. No **celular**, acesse o controle:
   ```
   http://<IP_DO_NOTEBOOK>:3000/controller
   ```

## 🎮 Controles
- **Teclado (notebook):**
  - `↑` `↓` `←` `→` — Mover
  - `Espaço` — Reiniciar
- **Controle (celular):**
  - Botões de direção
  - Gestos de deslizar (swipe)
  - Botão **Restart**

## 📂 Estrutura do projeto
```
.
├── public/
│   ├── index.html        # Tela do jogo
│   ├── controller.html   # Página de controle
├── server.js             # Servidor Node.js + Socket.IO
├── package.json
└── README.md
```

## 🛠 Tecnologias
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [Socket.IO](https://socket.io/)

## 📌 Observações
- O notebook e o celular **devem** estar na mesma rede para comunicação direta.
