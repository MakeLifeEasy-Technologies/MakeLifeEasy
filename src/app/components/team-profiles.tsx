import Image from "next/image";
import { foundingTeam } from "../team-members";

export default function TeamProfiles() {
  return (
    <div className="team-profiles-grid">
      {foundingTeam.map((member) => (
        <article className="team-profile-card" key={member.name}>
          <div className="team-profile-portrait">
            <Image
              alt={member.alt}
              fill
              sizes="(max-width: 760px) 76px, 104px"
              src={member.image}
            />
          </div>
          <div className="team-profile-copy">
            <span>FOUNDING TEAM</span>
            <h3>{member.name}</h3>
            <strong>{member.role}</strong>
            <p className="team-profile-focus">{member.focus}</p>
            <p>{member.summary}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
