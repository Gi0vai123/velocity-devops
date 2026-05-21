const express = require("express");

const app = express();

app.use(express.json());

let totalRequests = 0;
app.use((req, res, next) => {
  totalRequests++;
  next();
});

app.get("/", (req, res) => {
  res.json({ service: "estoque-service", status: "online" });
});

app.get("/estoque", (req, res) => {
  res.json([{ produto: "Notebook", quantidade: 15 }]);
});

app.get("/metrics", (req, res) => {
  res.set("Content-Type", "text/plain");
  res.send(
`# HELP http_requests_total Total de requisições HTTP
# TYPE http_requests_total counter
http_requests_total{service="estoque-service"} ${totalRequests}
# HELP nodejs_up Serviço está online
# TYPE nodejs_up gauge
nodejs_up{service="estoque-service"} 1
`);
});

const PORT = 3003;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Estoque Service rodando na porta ${PORT}`);
  });
}

module.exports = app;