const request = require("supertest");
const app = require("../index");

describe("GET /", () => {
  test("retorna status online", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("online");
  });
});

describe("GET /health", () => {
  test("retorna status UP", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("UP");
  });
});

describe("GET /servicos", () => {
  test("retorna lista de serviços", async () => {
    const res = await request(app).get("/servicos");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.servicos)).toBe(true);
  });
});

describe("GET /metrics", () => {
  test("retorna métricas no formato Prometheus", async () => {
    const res = await request(app).get("/metrics");
    expect(res.status).toBe(200);
    expect(res.text).toContain("http_requests_total");
  });
});