import Submission from "./Submission";
import { ArrowUpRight, ArrowRight, ChevronDown, Plus } from "lucide-react";
const discord = "https://discord.gg/aPaySZyw7M";
const group = "https://www.roblox.com/share/g/771406174";
const games = [
  [
    "Steal a Planets",
    "Outrun cosmic guardians and collect rare planets as you travel through space.",
  ],
  [
    "Throw a Bait For Animals",
    "Try different bait and explore new habitats to discover elusive animals.",
  ],
];
function Brand() {
  return (
    <a href="#home" className="brand">
      <img src="/logo.png" alt="LostSky Studio" />
    </a>
  );
}
export default function Home() {
  return (
    <div id="home">
      <header>
        <div className="wrap bar">
          <Brand />
          <nav>
            <a href="#games">Games</a>
            <a href="#studio">Studio</a>
            <a href="#pitch">Submit a game</a>
            <a href="#careers">Careers</a>
          </nav>
          <a className="btn outline" href={discord}>
            Join Discord <ArrowUpRight />
          </a>
        </div>
      </header>
      <main>
        <section className="hero">
          <div>
            <h1>
              We build worlds
              <br />
              worth returning to<span>.</span>
            </h1>
            <p>LostSky Studio builds, buys and invests in Roblox games.</p>
            <div className="actions">
              <a className="btn primary" href="#games">
                View our games <ArrowRight />
              </a>
              <a className="btn outline" href="#pitch">
                Submit a game
              </a>
            </div>
          </div>
          <a className="down" href="#games" aria-label="Scroll to games">
            <ChevronDown />
          </a>
        </section>
        <section className="wrap section" id="games">
          <small>Portfolio</small>
          <h2>
            Our games<span>.</span>
          </h2>
          <div className="grid">
            {games.map(([title, copy]) => (
              <article key={title}>
                <div className="art">
                  <div className="missing">
                    <strong>404</strong>Image not found
                  </div>
                  <div>In development</div>
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
                <details>
                  <summary>
                    Release information <Plus />
                  </summary>
                  <p>
                    We haven’t announced a release date yet.{" "}
                    <a href={group}>Follow us on Roblox ↗</a> for updates.
                  </p>
                </details>
              </article>
            ))}
          </div>
        </section>
        <section className="wrap section grid" id="studio">
          <img
            src="/studio.webp"
            alt="LostSky Studio above a moonlit mountain range"
          />
          <div>
            <small>The studio</small>
            <h2>
              About LostSky<span>.</span>
            </h2>
            <p>
              We’re an independent Roblox studio. Our developers, artists and
              animators work together from the first playable prototype through
              launch and ongoing updates.
            </p>
            <h3>Original games</h3>
            <p>
              Our first two projects explore what makes a collection satisfying
              to complete. In one, players race past guardians to steal planets.
              In the other, they learn which bait attracts each animal.
            </p>
            <h3>Acquisitions and investment</h3>
            <p>
              We buy existing Roblox games and invest in teams that want to keep
              building. If you’re ready to sell, we’d like to understand your
              game and its community. If you’re looking for funding, tell us
              what the investment would help you build.
            </p>
            <a className="text" href="#pitch">
              Pitch your game <ArrowRight />
            </a>
          </div>
        </section>
        <section className="wrap section grid contact" id="pitch">
          <div>
            <small>Acquisitions & investment</small>
            <h2>
              Tell us about
              <br />
              your game<span>.</span>
            </h2>
            <p>
              Share a playable link or demo if you have one. Tell us why players
              come back and whether you’re interested in a sale or an
              investment.
            </p>
            <p>
              We’ll use your email to follow up about the project. Please leave
              out passwords and private access codes.
            </p>
          </div>
          <Submission />
        </section>
        <section className="wrap section grid contact" id="careers">
          <div>
            <small>Careers</small>
            <h2>
              Work with us<span>.</span>
            </h2>
            <p>
              We’d like to meet people who build Roblox games, from Luau
              developers and environment artists to animators and UI designers.
            </p>
            <p>
              Share a portfolio or a link to a project you’re proud of. If it
              was a team effort, tell us which parts you made. We’ll contact you
              by email if there’s a fit.
            </p>
          </div>
          <Submission career />
        </section>
      </main>
      <footer className="wrap bar">
        <Brand />
        <div>© 2026 LostSky Studio</div>
        <a href={group}>Roblox ↗</a>
        <a href={discord}>Discord ↗</a>
      </footer>
    </div>
  );
}
