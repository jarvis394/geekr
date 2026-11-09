FROM node:26-alpine
WORKDIR /app
COPY . .
RUN npm install -g yarn@1.22.22 && \
    yarn install --frozen-lockfile && \
    yarn build
EXPOSE 5000
CMD yarn preview --host --port 5000
