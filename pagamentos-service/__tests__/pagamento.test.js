const request = require("supertest");
const app = require("../index");

describe("GET /", () => {
  test("retorna status online", async () => {
    const res = await request(app).get("/");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("online");
  });
});

describe("GET /pagamentos", () => {
  test("retorna lista de pagamentos", async () => {
    const res = await request(app).get("/pagamentos");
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