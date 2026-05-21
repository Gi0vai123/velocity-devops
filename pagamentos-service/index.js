const express = require("express");

const app = express();

app.use(express.json());

let totalRequests = 0;
app.use((req, res, next) => {
  totalRequests++;
  next();
});

app.get("/", (req, res) => {
  res.json({ service: "pagamentos-service", status: "online" });
});

app.get("/pagamentos", (req, res) => {
  res.json([{ id: 1, status: "Pagamento aprovado" }]);
});

app.get("/metrics", (req, res) => {
  res.set("Content-Type", "text/plain");
  res.send(
`# HELP http_requests_total Total de requisições HTTP
# TYPE http_requests_total counter
http_requests_total{service="pagamentos-service"} ${totalRequests}
# HELP nodejs_up Serviço está online
# TYPE nodejs_up gauge
nodejs_up{service="pagamentos-service"} 1
`);
});

const PORT = 3002;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Pagamentos Service rodando na porta ${PORT}`);
  });
}

module.exports = app;