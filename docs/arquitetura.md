# Arquitetura (rascunho para o capítulo 9)

```
MAST / NASA Exoplanet Archive
        |  (ingestion, offline)
        v
  SQLite ou PostgreSQL (metadados)    Arquivos parquet (curvas processadas)
        \                      /
         FastAPI (routers + services)
                  |
              React + Plotly
```

Decisão: curvas de luz processadas ficam em parquet e só os metadados vão ao banco.
