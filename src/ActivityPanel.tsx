const activities = [
  { day: 'MON', date: '28 JUL', initials: 'NV', name: 'Nikita Volkov', action: 'accepted your invite', sub: 'Tech Recruiter · Vertex', pill: '+1', tone: 'accept', color: 'amber' },
  { day: 'TUE', date: '29 JUL', initials: 'PN', name: 'Priya Nair', action: 'replied', sub: '“Tell me more about pricing”', pill: 'Reply', tone: 'reply', color: 'rose' },
  { day: '', date: '', initials: 'DR', name: 'Daniel Rossi', action: 'accepted your invite', sub: 'Head of Growth · Northstar', pill: '+1', tone: 'accept', color: 'blue' },
  { day: 'WED', date: '30 JUL', initials: 'JW', name: 'James Wu', action: 'accepted your invite', sub: 'VP Sales · Enterprise SaaS', pill: '+1', tone: 'accept', color: 'green' },
  { day: '', date: '', initials: 'MR', name: 'Marcus Reid', action: 'replied', sub: '“Yes — send over the details”', pill: 'Reply', tone: 'reply', color: 'purple' },
];

function ActivityCard({ item, duplicate = false }: { item: typeof activities[number]; duplicate?: boolean }) {
  return (
    <article className="activity-card" aria-hidden={duplicate || undefined}>
      {(item.day || item.date) && (
        <div className="activity-date">
          <span>{item.day}</span><span>{item.date}</span>
        </div>
      )}
      <div className="activity-row">
        <span className={`activity-avatar ${item.color}`}>{item.initials}</span>
        <div className="activity-copy">
          <p><strong>{item.name}</strong> {item.action}</p>
          <span>{item.sub}</span>
        </div>
        <span className={`activity-pill ${item.tone}`}>{item.pill}</span>
      </div>
    </article>
  );
}

export default function ActivityPanel() {
  return (
    <aside className="auth-visual" aria-label="Ampliflow outreach activity preview">
      <div className="auth-visual-dots" />
      <div className="auth-visual-glow" />
      <div className="auth-visual-main">
        <div className="activity-marquee">
          <div className="activity-track">
            {[...activities, ...activities].map((item, index) => (
              <ActivityCard key={`${item.initials}-${index}`} item={item} duplicate={index >= activities.length} />
            ))}
          </div>
        </div>
      </div>
      <div className="auth-visual-footer">
        <h2>LinkedIn outreach, on autopilot.</h2>
        <p>Build once. Ampliflow runs the follow-ups safely — so you can focus on closing.</p>
      </div>
    </aside>
  );
}
