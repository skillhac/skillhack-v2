import Link from "next/link";

export default function FundCTA() {
  return (
    <section id="fund" className="fund-section">
      <div className="fund-inner">
        <h2 className="fund-title">Support Syam&apos;s<br />Mission</h2>
        <p className="fund-desc">
          Every contribution brings Syam one step closer to the sky. Join the journey and help make history.
        </p>
        <a 
          href="https://buymeacoffee.com/skillhace" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-fund fund-btn"
        >
          ☕ Fuel my dream
        </a>
        <a 
          href="https://buymeacoffee.com/skillhace" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-outline-dark fund-btn"
          style={{ marginLeft: '0.75rem' }}
        >
          🚀 Support the journey
        </a>
      </div>
    </section>
  );
}
