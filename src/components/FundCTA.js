import Link from "next/link";

export default function FundCTA() {
  return (
    <section id="fund" className="fund-section">
      <div className="fund-inner">
        <h2 className="fund-title">Support Syam&apos;s<br />Mission</h2>
        <p className="fund-desc">
          Every contribution goes into the mission: the jumps, the training and the height. If the story has meant something to you, this is how you carry it forward.
        </p>
        <a 
          href="https://buymeacoffee.com/skillhace" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-fund fund-btn"
        >
          Fuel my dream
        </a>
      </div>
    </section>
  );
}
