# NexaDesk DevOps

API Node.js + Grafana + pipeline CI/CD. Leve e 100% funcional.

## Estrutura
```
NEXADESK-DEVOPS/
├── app.js                    # API /health + /metrics
├── Dockerfile                # imagem node:20-alpine
├── docker-compose.yml        # API + Grafana
├── README.md                 # este arquivo
├── RUNBOOK.md                # deploy + incidentes
├── .github/workflows/ci-cd.yml   # pipeline
├── docker-compose.staging.yml    # demo: 1 réplica
├── docker-compose.prod.yml       # demo: 3 réplicas
└── environments/
    ├── staging/staging.yaml  # K8s (1 réplica)
    └── prod/prod.yaml        # K8s (3 réplicas)
```

## Como rodar (Docker)
```bash
cd ~/nexadesk-devops
docker compose up -d --build
```
- API:     http://localhost:3000/health
- Grafana: http://localhost:30000  (admin / admin)

## Provar STAGING e PROD
```bash
docker compose -f docker-compose.staging.yml up -d   # 1 container
docker compose -p nexaprod -f docker-compose.prod.yml up -d  # 3 containers
docker ps
```

## Pipeline CI/CD
O `.github/workflows/ci-cd.yml` faz build → test automáticos no GitHub.
Repo: https://github.com/gfsouz/nexadesk2026devops
