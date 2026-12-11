from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import category_router
from app.routes import product_router
from app.routes import collection_router


app = FastAPI()

app.include_router(category_router)
app.include_router(product_router)
app.include_router(collection_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://mes-boucles-et-moi.vercel.app",
        
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {"Message": "Mise à jour automatique!"} 
