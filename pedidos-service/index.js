const express = require("express");

const app = express();

app.use(express.json());

let totalRequests = 0;
app.use((req, res, next) => {
  totalRequests++;
  next();
});

app.get("/", (req, res) => {
  res.json({
    service: "pedidos-service",
    status: "online"
  });
});

app.get("/pedidos", (req, res) => {
  res.json([
    { id: 1, produto: "Notebook", quantidade: 1 }
  ]);
});

app.get("/metrics", (req, res) => {
  res.set("Content-Type", "text/plain");
  res.send(
`# HELP http_requests_total Total de requisições HTTP
# TYPE http_requests_total counter
http_requests_total{service="pedidos-service"} ${totalRequests}
# HELP nodejs_up Serviço está online
# TYPE nodejs_up gauge
nodejs_up{service="pedidos-service"} 1
`);
});

const PORT = 3001;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Pedidos Service rodando na porta ${PORT}`);
  });
}

module.exports = app;