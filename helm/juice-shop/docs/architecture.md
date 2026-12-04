# Juice Shop Lab Architecture

This diagram shows the full Kubernetes lab topology for the customized OWASP Juice Shop (with advanced vulnerabilities).

```mermaid
flowchart LR
    subgraph External["External"]
        Users["Users / Browsers"]
    end

    subgraph K8s["Kubernetes Cluster<br/>namespace: juice-lab"]
        Ingress["Ingress Controller<br/>(nginx)<br/>juice.example.com"]
        
        Service["Service<br/>juice-shop<br/>ClusterIP :3000"]
        
        subgraph Deploy["Deployment: juice-shop<br/>replicas: 3–5"]
            Pod1["Pod 1<br/>Juice Shop<br/>:3000"]
            Pod2["Pod 2<br/>Juice Shop<br/>:3000"]
            Pod3["Pod 3<br/>Juice Shop<br/>:3000"]
            PodN["..."]
        end

        subgraph Optional["Optional: MultiJuicer"]
            MJ["MultiJuicer<br/>Balancer"]
            TeamPods["Dynamic per-team<br/>Juice Shop pods"]
        end
    end

    Image["Custom Image<br/>mazmazmaz/juice-shop<br/>add-advanced-vulns<br/>(ReDoS + advanced vulns)"]

    Users -->|HTTPS| Ingress
    Ingress --> Service
    Service --> Pod1
    Service --> Pod2
    Service --> Pod3
    Service --> PodN

    Pod1 -.-> Image
    Pod2 -.-> Image
    Pod3 -.-> Image

    Users -.->|Alternative path| MJ
    MJ --> TeamPods
    TeamPods -.-> Image

    classDef external fill:#e3f2fd,stroke:#1565c0,stroke-width:2px
    classDef k8s fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    classDef pod fill:#fff3e0,stroke:#ef6c00,stroke-width:2px
    classDef image fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px

    class Users external
    class Ingress,Service,Deploy,MJ k8s
    class Pod1,Pod2,Pod3,PodN,TeamPods pod
    class Image image
```

## How to view

- GitHub renders Mermaid diagrams automatically in Markdown.
- You can also paste the code into [Mermaid Live Editor](https://mermaid.live) to export as PNG or SVG.

## Related

- Helm chart: `../`
- Deployment values: `../values.yaml`
