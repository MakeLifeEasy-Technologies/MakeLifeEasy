"use client";

import { useAuthDemo, type DemoRole } from "./auth-demo-provider";

const signedInRoles: readonly DemoRole[] = ["user", "patron", "seller", "admin", "superadmin"];
const creators = [
  { id: "creator-demo-01", display: "Creator demo 01", category: "Beauty", ideas: 3, likes: 86, communitySupport: 34, followers: 24, patronBackersThisMonth: 18, avatar: "01" },
  { id: "creator-demo-02", display: "Creator demo 02", category: "Home essentials", ideas: 2, likes: 74, communitySupport: 42, followers: 19, patronBackersThisMonth: 14, avatar: "02" },
  { id: "creator-demo-03", display: "Creator demo 03", category: "Trendy", ideas: 4, likes: 62, communitySupport: 31, followers: 17, patronBackersThisMonth: 9, avatar: "03" },
].map((creator) => ({ ...creator, rankingScore: creator.likes + creator.communitySupport }));
const rankedCreators = [...creators]
  .sort((first, second) => second.rankingScore - first.rankingScore)
  .map((creator, index) => ({ ...creator, rank: index + 1 }));
const creatorOfMonth = creators.reduce((leader, creator) =>
  creator.patronBackersThisMonth > leader.patronBackersThisMonth ? creator : leader,
);

export default function FeaturedCreators() {
  const { followedCreatorIds, requestAccess, toggleCreatorFollow } = useAuthDemo();

  return (
    <section aria-labelledby="featured-creators-title" className="featured-creators-section">
      <article aria-labelledby="creator-of-month-title" className="creator-of-month-card">
        <div className="creator-of-month-mark" aria-hidden="true">✦</div>
        <div className="creator-of-month-copy">
          <span className="creator-month-label">CREATOR OF THE MONTH · DEMO PREVIEW</span>
          <h2 id="creator-of-month-title">{creatorOfMonth.display}</h2>
          <p>Selected by the most unique patrons backing this creator&apos;s public ideas during the month—not by membership subscriptions.</p>
          <div className="creator-month-metrics">
            <span><strong>{creatorOfMonth.patronBackersThisMonth}</strong> illustrative patrons this month</span>
            <span><strong>{creatorOfMonth.ideas}</strong> sample ideas receiving backing</span>
            <span>{creatorOfMonth.category}</span>
          </div>
        </div>
        <span className="creator-month-sample">SAMPLE METRICS</span>
      </article>
      <div className="featured-creators-heading">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> CREATOR COMMUNITY</div>
          <h2 id="featured-creators-title">Top 3 creators leaderboard</h2>
          <p>Founder Aravindh Raam has a separate spotlight above. These three demo profiles are ranked by likes and broader community support signals.</p>
        </div>
        <span className="creator-demo-badge">TOP 3 · DEMO RANKING</span>
      </div>
      <div className="featured-creators-grid">
        {rankedCreators.map((creator) => {
          const isFollowing = followedCreatorIds.has(creator.id);
          return (
            <article className="featured-creator-card" key={creator.id}>
              <div className="featured-creator-top">
                <span aria-hidden="true" className="featured-creator-avatar">{creator.avatar}</span>
                <span className="creator-rank">#{creator.rank}</span>
              </div>
              <h3>{creator.display}</h3>
              <p>{creator.category} · sample profile</p>
              <div className="featured-creator-stats">
                <span><strong>{creator.ideas}</strong> ideas</span>
                <span><strong>{creator.likes}</strong> illustrative likes</span>
                <span><strong>{creator.communitySupport}</strong> support signals</span>
                <span><strong>{creator.followers + (isFollowing ? 1 : 0)}</strong> illustrative followers</span>
              </div>
              <button
                aria-pressed={isFollowing}
                className="featured-follow-button"
                onClick={() => requestAccess("follow / subscribe to creators", signedInRoles, () => toggleCreatorFollow(creator.id))}
                type="button"
              >
                {isFollowing ? "Following ✓" : "Follow creator +"}
              </button>
            </article>
          );
        })}
      </div>
      <p className="creator-demo-disclaimer">Exactly three profiles are shown. Names, ranks, support signals, likes, followers, and monthly patron counts are illustrative demo values—not actual creators or popularity rankings. Production monthly awards should aggregate distinct patrons who voluntarily backed a creator&apos;s ideas during that calendar month. Membership payments alone do not count as product sponsorship.</p>
    </section>
  );
}
