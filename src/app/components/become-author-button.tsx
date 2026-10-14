"use client";

import { useAuthDemo, type DemoRole } from "./auth-demo-provider";

const signedInRoles: readonly DemoRole[] = ["user", "patron", "seller", "admin", "superadmin"];

export default function BecomeAuthorButton() {
  const { role, isAuthor, requestAccess, becomeAuthor } = useAuthDemo();

  return (
    <button
      className="button button-dark author-onboarding-button"
      onClick={() => requestAccess("create a free creator / author profile", signedInRoles, becomeAuthor)}
      type="button"
    >
      {isAuthor ? "Creator profile active · demo" : role ? "Become an author" : "Sign in to become an author"}
      <span aria-hidden="true">↗</span>
    </button>
  );
}
