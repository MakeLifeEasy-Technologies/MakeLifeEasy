# MakeLifeEasy Mock Sign-in and RBAC Guide

## Public browsing versus protected actions

- Visitors who are not signed in can browse the initial prototypes, concept-only design example, categories, and example ready-to-buy marketplace listings.
- Clicking a mock approved marketplace image, title, **Product details**, or **Buy now** opens a public product detail modal. It shows the mock sale approval, availability, placeholder seller, and fields where real description, price, and delivery information belong. The modal's **Continue to checkout** action then prompts for sign-in.
- Selecting **View details** on a prototype opens its category, current progress, image, and purchase eligibility.
- Every idea card credits the MakeLifeEasy founder for the initial four. Signed-in visitors can like/support an idea and follow/subscribe to its creator for free. Those mock actions live only in browser memory; reload the page and they reset.
- The creator spotlight is hardcoded to **Aravindh Raam**. The 4 initial ideas and 4 in-progress prototypes reflect the current project plan; the example likes/follower baseline is explicitly illustrative and is not a real count. Demo likes/follows change the preview counter temporarily.
- Other creators appear separately from the founder in a fixed **Top 3 creators leaderboard**. The three mock profiles are ranked by likes plus broader community support signals; names, order, scores, and follower counts are illustrative, not real people or rankings. It never expands beyond three entries.
- A separate **Creator of the Month** demo card previews a monthly award based on unique patrons who voluntarily backed a creator's product ideas during the month. Mock totals are generated examples. A paid membership by itself should not count as backing a product.
- Signed-in visitors can open **My profile** to see their current demo role, creator opt-in, liked ideas, followed creators, recent action history, and empty orders/sponsorship history. This data is temporary browser state and clears on sign-out or reload.
- A normal `user` can click **Sign in to become an author** and use `user` / `user`. The demo marks the session as an author locally; it does not create a persistent creator profile. No paid patron membership is required to become an author.
- Ideas and prototypes remain publicly viewable without sellability approval. Admin sale review is intended only when a creator explicitly submits a completed product as ready to sell.
- The marketplace checkout action also prompts for sign-in. It ends at a preview message and does not create an order or charge money.
- The header's **Sign in** button opens a demo username/password form. Credentials are checked in client-side code and select a demo role; no account, token, database record, or server session is created.

All prototype product titles/details and ready-to-buy marketplace cards are clearly illustrative until real listings and descriptions are supplied. Product status remains separate from sale approval. Public browsing must not expose private creator contact information.

## Demo roles

For this mock, use the same role name as username and password:

| Username | Password | Mock role |
|---|---|---|
| `user` | `user` | Community user |
| `patron` | `patron` | Patron |
| `seller` | `seller` | Seller |
| `admin` | `admin` | Admin |
| `superadmin` | `superadmin` | Superadmin |

The mock sign-in demonstrates the product's roles: `user`, `patron`, `seller`, `admin`, and `superadmin`. All signed-in mock roles may attempt an idea vote; mock checkout is currently enabled only for `user` and `patron`. These are demonstration rules, not the final production authorization matrix.

To preview:

1. Open the homepage in a fresh/private browser window or click **Sign out**.
2. Confirm that ideas and mock marketplace listings remain visible while signed out.
3. Click **Vote / support**. The demo username/password dialog should open.
4. Enter `user` / `user` (or another role pair). The local like/follow acknowledgement should appear; reload to verify that mock state is not persisted.
5. Click **View buying flow** in the marketplace while signed out. Sign-in should be required; enter `user` / `user` or `patron` / `patron`. The UI explicitly says no order or payment was made.
6. For a denied-role demonstration, sign out, start the buying flow, and enter `seller` / `seller` (or `admin` / `admin`). The dialog should show a mock 403 message; enter an allowed user or patron account to continue.
7. Click **Sign in to become an author** and enter `user` / `user`. The header should identify the author demo session. This does not create a real creator profile or submission.

## Backend RBAC tests

The backend's `require_roles()` dependency verifies server-side roles on a verified `Principal`. Unit tests exercise allowed roles and ensure disallowed roles produce HTTP 403. Run from `backend/` with its virtual environment active:

```bash
pytest tests/test_rbac.py
```

The backend currently has no registration/login/token-issuing endpoint and no production product/vote/checkout routes. Thus these tests validate the authorization primitive, not a deployed end-to-end authentication flow.

## Before production

- Replace the client-only username/password mock with real registration/sign-in and server-issued, short-lived credentials.
- Never accept a role supplied by the browser as proof of authority. Only trusted server-side account data or signed claims should determine it.
- Apply backend RBAC dependencies to every protected route and enforce object ownership, subscription status, and product workflow rules in services.
- Persist votes with a unique user/product constraint. Enforce purchase only for finished products that admins approved for sale and that remain available.
- Grant patrons contact/sponsorship features only after server-side verification of an active paid membership. Sponsorship is voluntary and separate from membership.
- Calculate Creator of the Month from deduplicated patron-to-idea backing events within the calendar month, grouped by idea creator; exclude patron membership charges, allow auditability, and define a documented tie-breaker. Do not treat likes/follows as patron backing.
- Add API integration tests for unauthenticated 401, authenticated-but-forbidden 403, allowed role success, ownership, and approval/workflow bypass attempts.
