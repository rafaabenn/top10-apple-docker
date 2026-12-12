# 1. Image de base : Linux léger avec Node.js déjà installé (vient de Docker Hub)
FROM node:22-alpine

# 2. Dossier de travail dans l'image
WORKDIR /app

# 3. Copier la liste des dépendances, puis les installer
COPY package*.json ./
RUN npm install --omit=dev

# 4. Copier le code de l'application
COPY server.js ./
COPY providers ./providers

USER node

# 5. Port utilisé par le serveur
EXPOSE 3000

# 6. Commande lancée au démarrage du conteneur
CMD ["node", "server.js"]