import os

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.pool import StaticPool
from sqlmodel import Session, SQLModel, create_engine

from app.database import get_session
from app.main import app

# Default: in-memory SQLite (no Postgres needed). To run against Postgres:
#   TEST_DATABASE_URL=postgresql+psycopg://user:pass@localhost:5432/collectiveboard_test pytest
TEST_DB_URL = os.getenv("TEST_DATABASE_URL", "sqlite://")


@pytest.fixture(name="client")
def client_fixture():
    kwargs = {}
    if TEST_DB_URL.startswith("sqlite"):
        kwargs = {"connect_args": {"check_same_thread": False}, "poolclass": StaticPool}
    engine = create_engine(TEST_DB_URL, **kwargs)
    SQLModel.metadata.drop_all(engine)
    SQLModel.metadata.create_all(engine)

    def override_get_session():
        with Session(engine) as session:
            yield session

    app.dependency_overrides[get_session] = override_get_session
    with TestClient(app) as client:
        yield client
    app.dependency_overrides.clear()
    SQLModel.metadata.drop_all(engine)
