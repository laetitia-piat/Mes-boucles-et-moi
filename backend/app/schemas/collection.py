
from pydantic import BaseModel


class CollectionCreate(BaseModel):
    name: str
    slug: str
    description: str | None = None
    image: str | None = None
