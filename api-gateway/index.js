const express = require("express");

const app = express();

app.use(express.json());

let totalRequests = 0;
app.use((req, res, next) => {
  totalRequests++;
  next();
});

app.get("/", (req, res) => {
  res.json({ gateway: "API Gateway", status: "online" });
});

app.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

app.get("/servicos", (req, res) => {
  res.json({ servicos: ["pedidos-service", "pagamentos-service", "estoque-service"] });
});

app.get("/metrics", (req, res) => {
  res.set("Content-Type", "text/plain");
  res.send(
`# HELP http_requests_total Total de requisições HTTP
# TYPE http_requests_total counter
http_requests_total{service="api-gateway"} ${totalRequests}
# HELP nodejs_up Serviço está online
# TYPE nodejs_up gauge
nodejs_up{service="api-gateway"} 1
`);
});

const PORT = 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`API Gateway rodando na porta ${PORT}`);
  });
}

module.exports = app;