const request = require("supertest");
const app = require("../index");

describe("GET /", () => {
  test("retorna status online", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("online");
  });
});

describe("GET /estoque", () => {
  test("retorna lista de estoque", async () => {
    const res = await request(app).get("/estoque");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});

describe("GET /metrics", () => {
  test("retorna métricas no formato Prometheus", async () => {
    const res = await request(app).get("/metrics");
    expect(res.status).toBe(200);
    expect(res.text).toContain("http_requests_total");
  });
});