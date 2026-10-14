from uuid import uuid4

import pytest
from fastapi import HTTPException

from app.core.security import Principal, Role, require_roles


@pytest.mark.parametrize("role", list(Role))
def test_allowed_roles_can_pass_role_guard(role: Role) -> None:
    principal = Principal(user_id=uuid4(), role=role)

    assert require_roles(role)(principal) == principal


@pytest.mark.parametrize(
    ("principal_role", "allowed_roles"),
    [
        (Role.USER, (Role.PATRON,)),
        (Role.SELLER, (Role.ADMIN, Role.SUPERADMIN)),
        (Role.PATRON, (Role.ADMIN,)),
    ],
)
def test_disallowed_role_receives_forbidden(
    principal_role: Role,
    allowed_roles: tuple[Role, ...],
) -> None:
    principal = Principal(user_id=uuid4(), role=principal_role)

    with pytest.raises(HTTPException) as error:
        require_roles(*allowed_roles)(principal)

    assert error.value.status_code == 403
