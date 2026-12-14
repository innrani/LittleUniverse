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

## Publicação

O frontend está configurado para GitHub Pages e a API FastAPI para Render.

1. No GitHub, abra **Settings > Pages** e selecione **GitHub Actions** como fonte de publicação.
2. No Render, crie um Blueprint usando este repositório e o arquivo `render.yaml`. O build do serviço instala as dependências, carrega o glossário e importa os metadados do catálogo NASA.
3. Configure a variável de repositório `VITE_API_URL` em **Settings > Secrets and variables > Actions > Variables**, usando a URL da API gerada pelo Render seguida de `/api`.
4. Faça push para `main` ou execute **Actions > Deploy to GitHub Pages > Run workflow**; o frontend será publicado em https://innrani.github.io/LittleUniverse/.

Sem `VITE_API_URL`, o site exibirá uma mensagem indicando que a API precisa ser configurada.

O catálogo implantado contém metadados. Curvas de luz não são baixadas em massa; elas precisam ser ingeridas separadamente. No plano gratuito do Render, o serviço pode entrar em suspensão após inatividade e demorar para responder ao primeiro acesso.

## Estrutura

- `backend/app`: API FastAPI (routers, services, models, schemas)
- `backend/ingestion`: scripts que alimentam o banco e os arquivos de curvas de luz
- `frontend/src`: React + Vite + Plotly
- `docs`: rascunhos de requisitos e arquitetura (capítulos 8 e 9 do TCC)

## Escopo

Somente objetos confirmados, previamente selecionados. Sem descoberta de novos planetas.
Confira os nomes em `backend/ingestion/curated_targets.yaml` antes de rodar a ingestão.
