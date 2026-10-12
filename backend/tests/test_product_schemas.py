import pytest
from pydantic import ValidationError

from app.schemas.product import ProductCreate, ProductProgress


def test_product_defaults_to_idea() -> None:
    product = ProductCreate(
        title="Desk organizer",
        description="A useful organizer for a small desk.",
    )

    assert product.progress is ProductProgress.IDEA


def test_product_title_is_validated() -> None:
    with pytest.raises(ValidationError):
        ProductCreate(title="No", description="A sufficiently long product description.")
