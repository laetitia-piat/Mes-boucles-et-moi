"""correct product column types

Revision ID: a7d9a92c508b
Revises: 1b6ba055fa42
Create Date: 2026-12-12 12:17:31.229774

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'a7d9a92c508b'
down_revision: Union[str, Sequence[str], None] = '1b6ba055fa42'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None



def upgrade() -> None:
    # Conversion des types de products
    op.alter_column(
        "products",
        "price",
        existing_type=sa.Integer(),
        type_=sa.Float(),
        existing_nullable=False,
        postgresql_using="price::double precision"
    )

    op.alter_column(
        "products",
        "stock",
        existing_type=sa.Text(),
        type_=sa.Integer(),
        existing_nullable=False,
        postgresql_using="COALESCE(NULLIF(stock, ''), '0')::integer"
    )

    op.alter_column(
        "products",
        "customizable",
        existing_type=sa.Text(),
        type_=sa.Boolean(),
        existing_nullable=True,
        nullable=False,
        postgresql_using="COALESCE(customizable::boolean, false)"
    )

    op.alter_column(
        "products",
        "reviews",
        existing_type=sa.Text(),
        type_=sa.Integer(),
        existing_nullable=False,
        postgresql_using="COALESCE(NULLIF(reviews, ''), '0')::integer"
    )

    op.alter_column(
    "products",
    "image",
    existing_type=sa.Text(),
    type_=sa.String(length=500),
    existing_nullable=True,
    postgresql_using="image::varchar(500)"
)

def downgrade() -> None:
    op.alter_column(
        "products",
        "reviews",
        existing_type=sa.Integer(),
        type_=sa.Text(),
        existing_nullable=False,
        postgresql_using="reviews::text"
    )

    op.alter_column(
        "products",
        "customizable",
        existing_type=sa.Boolean(),
        type_=sa.Text(),
        existing_nullable=False,
        nullable=True,
        postgresql_using="customizable::text"
    )

    op.alter_column(
        "products",
        "stock",
        existing_type=sa.Integer(),
        type_=sa.Text(),
        existing_nullable=False,
        postgresql_using="stock::text"
    )

    op.alter_column(
        "products",
        "price",
        existing_type=sa.Float(),
        type_=sa.Integer(),
        existing_nullable=False,
        postgresql_using="price::integer"
    )

    op.alter_column(
    "products",
    "image",
    existing_type=sa.String(length=500),
    type_=sa.Text(),
    existing_nullable=True,
    postgresql_using="image::text"
)