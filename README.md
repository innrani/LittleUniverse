# Little Universe

Plataforma de exploração de dados da missão TESS para astrônomos amadores.
Esqueleto inicial do TCC (IFBA, Sistemas de Informação).

Requisitos: Python 3.10+ e Node 18+. O banco é SQLite, então não precisa instalar mais nada.

## Backend

Dentro de `backend/`:

```bash
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt

python -m ingestion.seed_glossary   # textos dos modos Bebê e Aprendiz
python -m ingestion.load_targets    # baixa os objetos do MAST e do Exoplanet Archive
uvicorn app.main:app --reload --port 8000
```

Para importar todos os planetas confirmados com TIC associado ao catálogo, sem baixar
curvas de luz:

```bash
python -m ingestion.load_all_tess
```

API e documentação: http://localhost:8000/docs

Configuração opcional: copie `backend/.env.example` para `backend/.env`.
Para usar PostgreSQL, troque `LU_DATABASE_URL` e rode `pip install "psycopg[binary]"`.

## Frontend

Dentro de `frontend/`:

```bash
npm install
npm run dev
```

Abra http://localhost:5173 (o Vite encaminha `/api` para a porta 8000).

## Estrutura

- `backend/app`: API FastAPI (routers, services, models, schemas)
- `backend/ingestion`: scripts que alimentam o banco e os arquivos de curvas de luz
- `frontend/src`: React + Vite + Plotly
- `docs`: rascunhos de requisitos e arquitetura (capítulos 8 e 9 do TCC)

## Escopo

Somente objetos confirmados, previamente selecionados. Sem descoberta de novos planetas.
Confira os nomes em `backend/ingestion/curated_targets.yaml` antes de rodar a ingestão.
