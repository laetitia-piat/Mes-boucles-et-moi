
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload

from app.database import get_db
from app.models import Collection

router = APIRouter(
    prefix="/collection-signature",
    tags=["collection"]
)


# Récupérer toutes les collections
@router.get("/")
def get_collections(db: Session = Depends(get_db)):
    return db.query(Collection).all()


# Récupérer une collection par son slug avec ses produits
@router.get("/{slug}")
def get_collection(slug: str, db: Session = Depends(get_db)):
    collection = (
        db.query(Collection)
        .options(joinedload(Collection.products))
        .filter(Collection.slug == slug)
        .first()
    )

    if collection is None:
        raise HTTPException(
            status_code=404,
            detail="Collection introuvable"
        )

    return collection
