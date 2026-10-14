"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

export type DemoRole = "user" | "patron" | "seller" | "admin" | "superadmin";
export type DemoActivity = { id: number; action: string; detail: string };

const roleOptions: readonly { role: DemoRole; title: string; detail: string }[] = [
  { role: "user", title: "Community user", detail: "Vote and support ideas" },
  { role: "patron", title: "Patron", detail: "Explore creator contact and sponsorship" },
  { role: "seller", title: "Seller", detail: "Prepare marketplace listings" },
  { role: "admin", title: "Admin", detail: "Review product submissions" },
  { role: "superadmin", title: "Superadmin", detail: "Platform administration" },
];

type PendingAction = {
  label: string;
  allowedRoles: readonly DemoRole[];
  onAllowed: () => void;
};

type AuthDemoContextValue = {
  role: DemoRole | null;
  isAuthor: boolean;
  likedIdeaIds: ReadonlySet<string>;
  followedCreatorIds: ReadonlySet<string>;
  activityHistory: readonly DemoActivity[];
  statusMessage: string;
  requestAccess: (
    label: string,
    allowedRoles: readonly DemoRole[],
    onAllowed: () => void,
  ) => void;
  openDemoSignIn: () => void;
  signOutDemo: () => void;
  becomeAuthor: () => void;
  toggleIdeaLike: (ideaId: string) => void;
  toggleCreatorFollow: (creatorId: string) => void;
};

const AuthDemoContext = createContext<AuthDemoContextValue | null>(null);

export function AuthDemoProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<DemoRole | null>(null);
  const [isAuthor, setIsAuthor] = useState(false);
  const [likedIdeaIds, setLikedIdeaIds] = useState<Set<string>>(new Set());
  const [followedCreatorIds, setFollowedCreatorIds] = useState<Set<string>>(new Set());
  const [activityHistory, setActivityHistory] = useState<DemoActivity[]>([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const requestAccess = useCallback(
    (label: string, allowedRoles: readonly DemoRole[], onAllowed: () => void) => {
      if (role && allowedRoles.includes(role)) {
        onAllowed();
        return;
      }
      setPendingAction({ label, allowedRoles, onAllowed });
      setDialogOpen(true);
      setStatusMessage("");
    },
    [role],
  );

  const openDemoSignIn = useCallback(() => {
    setPendingAction(null);
    setDialogOpen(true);
    setStatusMessage("");
  }, []);

  const signOutDemo = useCallback(() => {
    setRole(null);
    setIsAuthor(false);
    setLikedIdeaIds(new Set());
    setFollowedCreatorIds(new Set());
    setActivityHistory([]);
    setStatusMessage("Signed out of the local demo.");
  }, []);

  const becomeAuthor = useCallback(() => {
    setIsAuthor(true);
    setActivityHistory((current) => [
      { id: Date.now(), action: "Creator profile", detail: "Opted into the author preview" },
      ...current,
    ]);
    setStatusMessage("Creator/author profile enabled in this demo only.");
  }, []);

  const toggleIdeaLike = useCallback((ideaId: string) => {
    const wasLiked = likedIdeaIds.has(ideaId);
    setLikedIdeaIds((current) => {
      const updated = new Set(current);
      if (updated.has(ideaId)) updated.delete(ideaId);
      else updated.add(ideaId);
      return updated;
    });
    const number = ideaId.replace("initial", "");
    setActivityHistory((current) => [
      { id: Date.now(), action: wasLiked ? "Removed like" : "Liked an idea", detail: `Initial product ${number}` },
      ...current,
    ]);
  }, [likedIdeaIds]);

  const toggleCreatorFollow = useCallback((creatorId: string) => {
    const wasFollowing = followedCreatorIds.has(creatorId);
    setFollowedCreatorIds((current) => {
      const updated = new Set(current);
      if (updated.has(creatorId)) updated.delete(creatorId);
      else updated.add(creatorId);
      return updated;
    });
    const creatorName = creatorId === "aravindh-raam" ? "Aravindh Raam" : creatorId;
    setActivityHistory((current) => [
      { id: Date.now(), action: wasFollowing ? "Unfollowed creator" : "Followed creator", detail: creatorName },
      ...current,
    ]);
  }, [followedCreatorIds]);

  const closeDialog = () => {
    setDialogOpen(false);
    setPassword("");
  };

  const submitDemoCredentials = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedUsername = username.trim().toLowerCase();
    const matchedRole = roleOptions.find((option) => option.role === normalizedUsername)?.role;

    if (!matchedRole || password !== normalizedUsername) {
      setStatusMessage(
        "Demo sign-in failed. Use the same role name for username and password, such as superadmin / superadmin.",
      );
      return;
    }

    setRole(matchedRole);
    if (pendingAction && !pendingAction.allowedRoles.includes(matchedRole)) {
      setStatusMessage(
        `403 — the demo ${matchedRole} role is signed in but cannot ${pendingAction.label}. Try an allowed role: ${pendingAction.allowedRoles.join(", ")}.`,
      );
      return;
    }

    const action = pendingAction;
    setPendingAction(null);
    closeDialog();
    if (action) action.onAllowed();
    else setStatusMessage(`Signed in to the local demo as ${matchedRole}.`);
  };

  const contextValue = useMemo(
    () => ({
      role,
      isAuthor,
      likedIdeaIds,
      followedCreatorIds,
      activityHistory,
      statusMessage,
      requestAccess,
      openDemoSignIn,
      signOutDemo,
      becomeAuthor,
      toggleIdeaLike,
      toggleCreatorFollow,
    }),
    [
      role,
      isAuthor,
      likedIdeaIds,
      followedCreatorIds,
      activityHistory,
      statusMessage,
      requestAccess,
      openDemoSignIn,
      signOutDemo,
      becomeAuthor,
      toggleIdeaLike,
      toggleCreatorFollow,
    ],
  );

  return (
    <AuthDemoContext.Provider value={contextValue}>
      {children}
      {dialogOpen && (
        <div
          className="demo-auth-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <section
            aria-labelledby="demo-auth-title"
            aria-modal="true"
            className="demo-auth-dialog"
            role="dialog"
          >
            <button
              aria-label="Close sign-in dialog"
              className="demo-auth-close"
              onClick={closeDialog}
              type="button"
            >
              ×
            </button>
            <span className="demo-auth-kicker">MAKELIFEEASY ACCOUNT</span>
            <h2 id="demo-auth-title">
              {pendingAction ? `Sign in to ${pendingAction.label}` : "Sign in to MakeLifeEasy"}
            </h2>
            <p className="demo-auth-description">
              Browse ideas and store listings without signing in. Use one of these mock credentials
              to preview protected actions. This form does not contact a server or create an
              account.
            </p>
            {pendingAction && (
              <p className="demo-auth-required">
                Required for this action: {pendingAction.allowedRoles.join(", ")}.
              </p>
            )}
            {statusMessage && <p className="demo-auth-error" role="alert">{statusMessage}</p>}
            <form className="demo-auth-form" onSubmit={submitDemoCredentials}>
              <label htmlFor="demo-username">Username</label>
              <input
                autoComplete="username"
                autoFocus
                id="demo-username"
                onChange={(event) => setUsername(event.target.value)}
                placeholder="e.g. superadmin"
                required
                value={username}
              />
              <label htmlFor="demo-password">Password</label>
              <input
                autoComplete="current-password"
                id="demo-password"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="For this mock, same as username"
                required
                type="password"
                value={password}
              />
              <button className="button button-dark demo-auth-submit" type="submit">
                Sign in to demo
              </button>
            </form>
            <div className="demo-credentials-help">
              <strong>Mock credentials (username / password)</strong>
              {roleOptions.map((option) => (
                <span key={option.role}>
                  <b>{option.role} / {option.role}</b> — {option.detail}
                </span>
              ))}
            </div>
            <p className="demo-auth-warning">
              Demo only: credentials and roles are checked in browser memory, not against a server.
              Production access must use server-issued sessions/tokens and backend RBAC checks.
            </p>
          </section>
        </div>
      )}
    </AuthDemoContext.Provider>
  );
}

export function useAuthDemo(): AuthDemoContextValue {
  const context = useContext(AuthDemoContext);
  if (!context) {
    throw new Error("useAuthDemo must be used inside AuthDemoProvider");
  }
  return context;
}

export function AuthDemoControls() {
  const { role, isAuthor, likedIdeaIds, followedCreatorIds, activityHistory, openDemoSignIn, signOutDemo } = useAuthDemo();
  const [profileOpen, setProfileOpen] = useState(false);

  if (!role) {
    return (
      <button className="sign-in" onClick={openDemoSignIn} type="button">
        Sign in
      </button>
    );
  }

  return (
    <>
      <div className="demo-session-controls">
        <button className="demo-profile-button" onClick={() => setProfileOpen(true)} type="button">My profile</button>
        <button className="demo-role-chip" onClick={openDemoSignIn} type="button">
          Demo: {role}{isAuthor ? " · author" : ""} · change role
        </button>
        <button className="sign-in" onClick={signOutDemo} type="button">Sign out</button>
      </div>
      {profileOpen && (
        <div className="demo-auth-backdrop" onClick={(event) => {
          if (event.target === event.currentTarget) setProfileOpen(false);
        }}>
          <section aria-labelledby="my-profile-title" aria-modal="true" className="my-profile-dialog" role="dialog">
            <button aria-label="Close my profile" className="demo-auth-close" onClick={() => setProfileOpen(false)} type="button">×</button>
            <span className="demo-auth-kicker">LOCAL DEMO PROFILE</span>
            <h2 id="my-profile-title">My MakeLifeEasy profile</h2>
            <p className="demo-auth-description">Role: <strong>{role}</strong> · {isAuthor ? "Creator profile enabled" : "Community member"}</p>
            <div className="my-profile-stats">
              <div><strong>{likedIdeaIds.size}</strong><span>ideas liked</span></div>
              <div><strong>{followedCreatorIds.size}</strong><span>creators followed</span></div>
              <div><strong>{activityHistory.length}</strong><span>activity events</span></div>
            </div>
            <div className="my-profile-lists">
              <section><h3>Liked ideas</h3>{likedIdeaIds.size ? <ul>{[...likedIdeaIds].map((id) => <li key={id}>Initial product {id.replace("initial", "")}</li>)}</ul> : <p>No liked ideas in this demo session yet.</p>}</section>
              <section><h3>Creator subscriptions</h3>{followedCreatorIds.size ? <ul>{[...followedCreatorIds].map((id) => <li key={id}>{id === "aravindh-raam" ? "Aravindh Raam" : id.replaceAll("-", " ")}</li>)}</ul> : <p>You are not following creators in this demo session yet.</p>}</section>
            </div>
            <section className="my-profile-history"><h3>Recent activity</h3>{activityHistory.length ? <ol>{activityHistory.slice(0, 8).map((entry, index) => <li key={`${entry.id}-${index}`}><strong>{entry.action}</strong><span>{entry.detail}</span></li>)}</ol> : <p>Your demo likes, follows, and creator actions will appear here.</p>}</section>
            <section className="my-profile-history"><h3>Orders & sponsorships</h3><p>No demo orders or sponsorships. Store checkout and patron backing are not implemented in this preview.</p></section>
            <p className="demo-auth-warning">Demo only: this profile is in browser memory. Activity is not saved to an account or database and clears when you sign out or reload.</p>
          </section>
        </div>
      )}
    </>
  );
}
