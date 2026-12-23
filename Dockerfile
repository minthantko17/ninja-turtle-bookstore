FROM node
WORKDIR /app
COPY package.json package-lock.json /app/
RUN npm ci
COPY . /app

CMD ["node", "server.js"]

EXPOSE 3000