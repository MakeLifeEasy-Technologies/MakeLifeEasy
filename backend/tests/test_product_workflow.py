from uuid import uuid4

import pytest

from app.models.product import Product
from app.schemas.product import ProductProgress
from app.services.product_service import ProductWorkflowError, ensure_purchasable


def test_only_approved_available_products_are_purchasable() -> None:
    product = Product(
        creator_id=uuid4(),
        title="Ready product",
        description="A reviewed, finished product.",
        progress=ProductProgress.AVAILABLE.value,
        is_approved_for_sale=True,
    )

    ensure_purchasable(product)


def test_prototype_cannot_be_purchased() -> None:
    product = Product(
        creator_id=uuid4(),
        title="Prototype",
        description="A prototype that is still in development.",
        progress=ProductProgress.PROTOTYPE_IN_PROGRESS.value,
        is_approved_for_sale=False,
    )

    with pytest.raises(ProductWorkflowError):
        ensure_purchasable(product)
