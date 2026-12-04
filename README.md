# github-tool-demo

A small Express API. `GET /health` returns HTTP 200 with `{"status":"ok"}`.

## Run locally

With Node.js 22 and npm installed, run:

```sh
npm install
npm start
```

The server uses port 3000 by default. Set `PORT` to use a different port. To check the default endpoint:

```sh
curl http://localhost:3000/health
```

## Run tests

```sh
npm test
```