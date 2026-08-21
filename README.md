# NexaDesk DevOps — organizado e 100% funcional

Estrutura em pastas para a atividade, com API Node + Grafana e pipeline CI/CD.

## Estrutura
```
NEXADESK-DEVOPS/
├── app.js                    # API /health + /metrics
├── Dockerfile                # imagem node:20-alpine
├── docker-compose.yml        # API + Grafana (provisioning embutido)
├── README.md                 # este arquivo
├── RUNBOOK.md                # deploy + incidentes
├── .github/workflows/ci-cd.yml   # pipeline GitHub Actions
└── environments/
    ├── staging/staging.yaml  # deploy K8s (1 réplica)
    └── prod/prod.yaml        # deploy K8s (3 réplicas)
```

## Opção A — Docker Compose (mais fácil, sem Minikube)
```bash
docker compose up -d --build
```
- API:      http://localhost:3000/health
- Grafana:  http://localhost:30000  (admin / admin) → dashboard "NexaDesk API"

O Grafana já vem com o datasource (TestData) e o dashboard provisionados
automaticamente (sem Prometheus).

## Opção B — Kubernetes (Minikube)
```bash
minikube start --driver=qemu2
eval "$(minikube -p minikube docker-env)"
docker build -t nexadesk-api:1.0.0 .
kubectl apply -f environments/staging/staging.yaml   # ou prod/prod.yaml
kubectl -n nexadesk port-forward svc/nexadesk 3000:3000
```

## Fluxo CI/CD
O pipeline `.github/workflows/ci-cd.yml` faz build → test (health/metrics) →
deploy. Staging automático em `main`; prod via dispatch manual. Rollback:
`kubectl -n nexadesk rollout undo deployment/nexadesk`.
