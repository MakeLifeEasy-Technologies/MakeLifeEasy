"use client";

import { useAuthDemo, type DemoRole } from "./auth-demo-provider";

const founderId = "aravindh-raam";
const prototypeIds = ["initial1", "initial2", "initial3", "initial4"];
const signedInRoles: readonly DemoRole[] = ["user", "patron", "seller", "admin", "superadmin"];
const illustrativeLikeBaseline = 128;
const illustrativeFollowerBaseline = 36;

export default function FounderProfile() {
  const { likedIdeaIds, followedCreatorIds, requestAccess, toggleCreatorFollow } = useAuthDemo();
  const demoLikes = prototypeIds.filter((id) => likedIdeaIds.has(id)).length;
  const demoFollow = followedCreatorIds.has(founderId) ? 1 : 0;

  return (
    <section aria-labelledby="founder-profile-title" className="founder-profile-card" id="founder-profile">
      <div className="founder-profile-main">
        <div aria-hidden="true" className="founder-avatar">AR</div>
        <div className="founder-identity">
          <span className="founder-kicker">CREATOR SPOTLIGHT · FOUNDER</span>
          <h2 id="founder-profile-title">Aravindh Raam</h2>
          <p>MakeLifeEasy founder · Sharing the first four product innovations, currently in prototype development.</p>
          <div className="founder-category-tags"><span>Beauty</span><span>Home essentials</span><span>Trendy</span></div>
        </div>
        <button
          aria-pressed={demoFollow === 1}
          className="founder-follow-button"
          onClick={() => requestAccess("follow / subscribe to Aravindh Raam", signedInRoles, () => toggleCreatorFollow(founderId))}
          type="button"
        >
          {demoFollow ? "Following ✓" : "Follow creator +"}
        </button>
      </div>
      <div aria-label="Founder demo statistics" className="founder-stats">
        <div><strong>4</strong><span>initial ideas</span></div>
        <div><strong>4</strong><span>prototypes in progress</span></div>
        <div><strong>{illustrativeLikeBaseline + demoLikes}</strong><span>illustrative likes{demoLikes ? ` (+${demoLikes} in this demo)` : ""}</span></div>
        <div><strong>{illustrativeFollowerBaseline + demoFollow}</strong><span>illustrative followers{demoFollow ? " (+1 in this demo)" : ""}</span></div>
      </div>
      <p className="founder-stats-note">Example profile analytics for the UI preview. Likes/followers are illustrative, not actual audience totals; your demo actions are temporary and reset when you sign out or reload.</p>
    </section>
  );
}
