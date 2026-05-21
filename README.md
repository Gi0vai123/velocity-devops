# PEDIDO VELOZ DEVOPS

> **Giovani Ribeiro ~~Lima~~**  
> Disciplina de Cloud DevOps — Arquitetura de Microsserviços Cloud-Native

---

## O QUE É ISSO?

Uma plataforma de pedidos construída do zero com práticas modernas de DevOps: microsserviços conteinerizados, orquestração Kubernetes, pipeline CI/CD automatizado, observabilidade com Prometheus + Grafana e infraestrutura como código com Terraform.

O projeto simula a modernização de uma empresa de e-commerce chamada **Loja Veloz** — do ambiente local até produção em Kubernetes.

---

## VÍDEO PITCH

▶️ [Assistir no YouTube](https://youtu.be/3qgwtoG2TRM)

---

## STACK

| Camada | Tecnologia |
|---|---|
| Backend | Node.js + Express |
| Containers | Docker + Docker Compose |
| Orquestração | Kubernetes (Docker Desktop) |
| CI/CD | GitHub Actions |
| Observabilidade | Prometheus + Grafana |
| Banco de dados | PostgreSQL |
| IaC | Terraform |

---

## ARQUITETURA

```
Cliente
  └── API Gateway :3000
        ├── pedidos-service    :3001
        ├── pagamentos-service :3002
        └── estoque-service    :3003
                    │
              PostgreSQL :5432
```

---

## ESTRUTURA DE PASTAS

```
pedido-veloz-devops/
├── .github/
│   └── workflows/
│       └── ci.yml                  # Pipeline CI/CD
├── api-gateway/
│   ├── Dockerfile
│   ├── index.js
│   └── __tests__/
├── pedidos-service/
│   ├── Dockerfile
│   ├── index.js
│   └── __tests__/
├── pagamentos-service/
│   ├── Dockerfile
│   ├── index.js
│   └── __tests__/
├── estoque-service/
│   ├── Dockerfile
│   ├── index.js
│   └── __tests__/
├── k8s/
│   ├── gateway-deployment.yaml
│   ├── gateway-service.yaml
│   ├── pedidos-deployment.yaml
│   ├── pedidos-service.yaml
│   ├── pedidos-hpa.yaml            # Horizontal Pod Autoscaler
│   ├── pagamentos-deployment.yaml
│   ├── pagamentos-service.yaml
│   ├── estoque-deployment.yaml
│   ├── estoque-service.yaml
│   ├── postgres-secret.yaml
│   └── security.md
├── observability/
│   ├── prometheus.yml
│   └── grafana.md
├── terraform/
│   ├── main.tf
│   ├── provider.tf
│   ├── variables.tf
│   └── outputs.tf
├── docs/
│   └── imagens/
├── docker-compose.yml
└── README.md
```

---

## PRÉ-REQUISITOS

- Git
- Docker Desktop (com Kubernetes habilitado)
- Node.js 18+

### Habilitar Kubernetes no Docker Desktop

```
Settings → Kubernetes → Enable Kubernetes → Apply & Restart
```

---

## AMBIENTE LOCAL — DOCKER COMPOSE

```bash
# Clonar o repositório
git clone https://github.com/Gi0vai123/velocity-devops.git
cd pedido-veloz-devops

# Subir toda a stack
docker compose up --build

# Verificar containers
docker ps

# Parar
docker compose down
```

### Endpoints disponíveis

| Serviço | URL |
|---|---|
| API Gateway | http://localhost:3000 |
| Pedidos | http://localhost:3001/pedidos |
| Pagamentos | http://localhost:3002/pagamentos |
| Estoque | http://localhost:3003/estoque |
| Métricas | http://localhost:3001/metrics |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3004 |

---

## TESTES AUTOMATIZADOS

Cada serviço tem testes unitários com Jest + Supertest.

```bash
# Rodar testes por serviço
cd pedidos-service && npm install && npm test
cd ../pagamentos-service && npm install && npm test
cd ../estoque-service && npm install && npm test
cd ../api-gateway && npm install && npm test
```

---

## KUBERNETES — PRODUÇÃO

```bash
# Aplicar todos os manifests
kubectl apply -f k8s/

# Verificar pods
kubectl get pods

# Verificar services
kubectl get services

# Verificar HPA
kubectl get hpa

# Verificar tudo
kubectl get all
```

### O que está configurado

- **Deployments** para todos os 4 serviços
- **Services** (LoadBalancer para o gateway, ClusterIP para os demais)
- **HPA** no pedidos-service: escala de 2 a 5 réplicas com base em CPU
- **Secrets** para credenciais do PostgreSQL
- **ConfigMaps** por serviço

---

## OBSERVABILIDADE

```bash
# Prometheus
http://localhost:9090/targets   # todos os targets devem estar UP

# Grafana
http://localhost:3004
login: admin / admin
```

### Configurar Grafana

1. Connections → Data Sources → Add → Prometheus
2. URL: `http://prometheus:9090`
3. Save & Test
4. Dashboards → New → Add visualization
5. Metric: `http_requests_total`

Cada serviço expõe métricas em `/metrics` no formato Prometheus.

---

## CI/CD — GITHUB ACTIONS

Pipeline em `.github/workflows/ci.yml` executando automaticamente:

1. Checkout do código
2. Instalação de dependências (`npm install`)
3. Testes (`npm test`)
4. Build das imagens Docker

---

## TERRAFORM — INFRAESTRUTURA COMO CÓDIGO

```bash
cd terraform

terraform init      # inicializa providers
terraform validate  # valida sintaxe
terraform plan      # visualiza o que será criado
```

Provisiona cluster Kubernetes gerenciado na cloud com VPC dedicada, node pool com autoscaling e banco de dados gerenciado.

---

## ESTRATÉGIA DE DEPLOY

**Rolling Update** com `maxSurge: 1` e `maxUnavailable: 0` — garante zero downtime durante atualizações. Em caso de falha:

```bash
kubectl rollout undo deployment/pedidos-service
```

---

## ESCALABILIDADE

O HPA do pedidos-service escala automaticamente baseado em uso de CPU:

```bash
kubectl get hpa
```

| Configuração | Valor |
|---|---|
| Mínimo de réplicas | 2 |
| Máximo de réplicas | 5 |
| Gatilho de CPU | 70% |

---

## SEGURANÇA

- Credenciais do PostgreSQL armazenadas em Kubernetes Secrets
- ConfigMaps separados por serviço
- Isolamento de containers por rede Docker dedicada
- Sem credenciais hardcoded no código

---

## AUTOR

**Giovani Ribeiro ~~Lima~~**  
Projeto acadêmico — Cloud DevOps  
Arquitetura cloud-native com microsserviços, Docker, Kubernetes, CI/CD e observabilidade.