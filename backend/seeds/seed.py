from app.database import SessionLocal
from app.models.category import Category
from app.models.product import Product
from app.models.collection import Collection

COLLECTIONS = [
    {
        "id": 1,
        "name": "Lila",
        "slug": "lila",
        "description": "Douceur et délicatesse",
        "image": "/images/collections/lila.jpg",
    },
    {
        "id": 2,
        "name": "Shadow",
        "slug": "shadow",
        "description": "Caractère et élégance",
        "image": "/images/collections/shadow.jpg",
    },
    {
        "id": 3,
        "name": "Marley",
        "slug": "marley",
        "description": "Couleurs et originalité",
        "image": "/images/collections/marley.jpg",
    },
]


CATEGORIES = [
    {
        "id": 1,
        "name": "Colliers",
        "description": "Brillez avec élégance",
        "image": "/images/category_necklaces.png",
        "link": "/creation/colliers",
    },
    {
        "id": 2,
        "name": "Boucles d'oreilles",
        "description": "Légères et pleines de charme",
        "image": "/images/category_earrings.png",
        "link": "/creation/boucles-oreilles",
    },
    {
        "id": 3,
        "name": "Bracelets",
        "description": "Délicats et raffinés",
        "image": "/images/category_bracelets.png",
        "link": "/creation/bracelets",
    },
    {
        "id": 4,
        "name": "Porte-clés",
        "description": "Emportez votre magie",
        "image": "/images/category-keyring.png",
        "link": "/creation/porte-cles",
    },
]


PRODUCTS = [
    {
        "id": 1,
        "name": "Collier Initiale",
        "description": None,
        "price": 24,
        "stock": 0,
        "image": "/images/product_necklace.png",
        "customizable": False,
        "reviews": 0,
        "category_id": 1,
    },
    {
        "id": 2,
        "name": "Boucles Prénom",
        "description": None,
        "price": 20,
        "stock": 0,
        "image": "/images/product_earrings.png",
        "customizable": False,
        "reviews": 0,
        "category_id": 2,
    },
    {
        "id": 3,
        "name": "Bracelet Initiale",
        "description": None,
        "price": 18,
        "stock": 0,
        "image": "/images/product_bracelet.png",
        "customizable": False,
        "reviews": 0,
        "category_id": 3,
    },
    {
        "id": 4,
        "name": "Collier Lune Étoilée",
        "description": None,
        "price": 26,
        "stock": 0,
        "image": "/images/product_moonNecklace.png",
        "customizable": False,
        "reviews": 0,
        "category_id": 1,
    },
    {
        "id": 5,
        "name": "Boucles Lune",
        "description": None,
        "price": 22,
        "stock": 0,
        "image": "/images/product_moonEarrings.png",
        "customizable": False,
        "reviews": 0,
        "category_id": 2,
    },
    {
        "id": 6,
        "name": "Porte-clé Initiale",
        "description": None,
        "price": 12,
        "stock": 0,
        "image": "/images/product_keyring.png",
        "customizable": False,
        "reviews": 0,
        "category_id": 4,
    },
    {
        "id": 7,
        "name": "Boucles Lila",
        "description": None,
        "price": 12,
        "stock": 0,
        "image": "/images/collections/1000011548.jpg",
        "customizable": False,
        "reviews": 0,
        "category_id": 4,
        "collection_id": 1,
    },
]


def seed_categories(db):
    # Identifiants des catégories présentes dans le seed
    category_ids = {data["id"] for data in CATEGORIES}

    # Supprimer les catégories qui ne sont plus dans le seed
    categories_to_delete = db.query(Category).filter(
        ~Category.id.in_(category_ids)
    ).all()

    for category in categories_to_delete:
        db.delete(category)

    # Ajouter ou mettre à jour les catégories
    for data in CATEGORIES:
        category = db.get(Category, data["id"])

        if category is None:
            db.add(Category(**data))
        else:
            for key, value in data.items():
                setattr(category, key, value)

    db.flush()


def seed_products(db):
    for data in PRODUCTS:
        product = db.get(Product, data["id"])

        if product is None:
            db.add(Product(**data))
        else:
            # Rend le seed relançable : met à jour les données existantes.
            for key, value in data.items():
                setattr(product, key, value)

def seed_collections(db):
    for data in COLLECTIONS:
        collection = db.get(Collection, data["id"])

        if collection is None:
            db.add(Collection(**data))
        else:
            for key, value in data.items():
                setattr(collection, key, value)

    db.flush()

def main():
    db = SessionLocal()

    try:
        seed_categories(db)
        seed_products(db)
        seed_collections(db)
        db.commit()
        print("✅ Seed terminé : catégories, produits et collections présents en base.")
    except Exception:
        db.rollback()
        print("❌ Erreur pendant le seed, rollback effectué.")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    main()