from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from core.database import Base, engine
from models import feedback  # noqa: F401
from routers.feedback import public_router, admin_router, admin_auth_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="UAES SUG Feedback API")

app.include_router(public_router)
app.include_router(admin_auth_router)
app.include_router(admin_router)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # add your deployed frontend URL too
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["Authorization", "Content-Type", "Idempotency-Key"],
)

@app.get("/")
def root():
    return {"message": "SUG Feedback API is running"}