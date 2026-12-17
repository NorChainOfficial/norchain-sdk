/** Drawn from the code in apps/ and docker-compose.yml. Update it when they change. */
const tiers = [
  { label: 'Apps', items: ['Explorer', 'NEX Exchange', 'NorStudio', 'Your app'] },
  { label: 'Service', items: ['Unified API'], lead: true },
  { label: 'Data', items: ['NorChain node', 'PostgreSQL', 'Redis'] },
];

const steps = ['REST, GraphQL and WebSocket', 'JSON-RPC, SQL and cache'];

export default function Architecture() {
  return (
    <div
      className="diagram"
      role="img"
      aria-label="Apps call the Unified API. The API reads from a NorChain node, PostgreSQL and Redis."
    >
      {tiers.map((tier, index) => (
        <div key={tier.label}>
          <div className={tier.lead ? 'tier lead' : 'tier'}>
            {tier.items.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          {steps[index] && <p>{steps[index]}</p>}
        </div>
      ))}
    </div>
  );
}
