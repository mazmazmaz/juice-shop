# Juice Shop Helm Chart

Multi-replica Helm chart for the customized OWASP Juice Shop (with advanced vulnerabilities such as ReDoS).

## Architecture

See the full lab topology diagram: [docs/architecture.md](docs/architecture.md)

## Prerequisites

- Kubernetes 1.19+
- Helm 3+

## Install

```bash
# From this repository (after cloning)
helm upgrade --install juice-shop ./helm/juice-shop \
  --set replicaCount=3 \
  --set image.repository=your-registry/juice-shop-custom \
  --set image.tag=latest
```

## Using your custom image

Build and push the image from the `add-advanced-vulns` branch, then:

```bash
helm upgrade --install juice-shop ./helm/juice-shop \
  --set image.repository=ghcr.io/mazmazmaz/juice-shop \
  --set image.tag=add-advanced-vulns \
  --set replicaCount=5
```

## Uninstall

```bash
helm uninstall juice-shop
```

## Values

| Key | Description | Default |
|-----|-------------|---------|
| replicaCount | Number of pods | 3 |
| image.repository | Container image | bkimminich/juice-shop |
| image.tag | Image tag | latest |
| service.type | Service type | ClusterIP |
| ingress.enabled | Enable Ingress | false |
| resources | CPU/memory requests & limits | 100m/256Mi requests, 500m/512Mi limits |

See `values.yaml` for the full list.
