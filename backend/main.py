
# pyrefly: ignore[missing-import]
from fastapi import FastAPI

app = FastAPI(title="CollectiveBoard API")


@app.get("/")
def root():
    return {"message": "CollectiveBoard API"}


@app.get("/health")
def health():
    return {"status": "ok"}
