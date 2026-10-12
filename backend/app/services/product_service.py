from app.models.product import Product
from app.schemas.product import ProductProgress


class ProductWorkflowError(ValueError):
    """Raised when a product is used in a state the workflow does not permit."""


def ensure_purchasable(product: Product) -> None:
    """Require both a completed status and explicit admin approval before checkout."""
    if product.progress != ProductProgress.AVAILABLE.value or not product.is_approved_for_sale:
        raise ProductWorkflowError("Only approved products marked available may be purchased")
