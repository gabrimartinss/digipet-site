import { useEffect, useRef, useState } from "react";
import cover from "./assets/cover.webp";
import front from "./assets/giromon-front.webp";
import logo from "./assets/logo-agumon.webp";
import poster from "./assets/poster.webp";
import { DigimonChart } from "./components/Chart";
import { FileCity, WorldMap } from "./components/Explore";
import { NewGame } from "./components/NewGame";
import { usePartner, type Partner } from "./components/partner";
import { Taskbar } from "./components/Taskbar";
import { Bar, PixelIcon, Window } from "./components/ui";
import { DISCLAIMER, NEWS, PRINTS, RELEASE, SECTIONS, SUPPORT_URL, TRAILER_URL, type Print } from "./content";

function Screenshot({ print, onOpen }: { print: Print; onOpen: (print: Print) => void }) {
  return (
    <button type="button" className="print" aria-label={`Enlarge: ${print.alt}`} onClick={() => onOpen(print)}>
      <img src={print.src} alt={print.alt} width={print.width} height={print.height} loading="lazy" />
    </button>
  );
}

function Lightbox({ print, onClose }: { print: Print | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (print) ref.current?.showModal();
  }, [print]);

  return (
    <dialog ref={ref} className="lightbox" aria-label="Screenshot" onClose={onClose} onClick={() => ref.current?.close()}>
      {print && <img src={print.src} alt={print.alt} width={print.width} height={print.height} />}
      <button type="button" className="close" aria-label="Close">X</button>
    </dialog>
  );
}

function Ticker() {
  const line = NEWS.map((item) => <span key={item}>{item}</span>);
  return (
    <div className="ticker">
      <b>News</b>
      <div>
        <p>{line}</p>
        <p aria-hidden="true">{line}</p>
      </div>
    </div>
  );
}

function PartnerWindow({ partner }: { partner: Partner }) {
  return (
    <Window title="Partner" className="partner">
      <div className="portrait">
        {partner.hungry && <span className="data-tag alert">Hungry!</span>}
        <img src={front} alt="Giromon" width="167" height="178" />
      </div>
      <p className="partner-name">Giromon</p>
      <ul className="stat-list">
        <li>
          <span>Food</span>
          <Bar value={partner.food} max={100} color="#c8e04a" />
          <b>{partner.food}</b>
        </li>
        <li>
          <span>Mood</span>
          <Bar value={partner.mood} max={100} color="#ff8fc0" />
          <b>{partner.mood}</b>
        </li>
      </ul>
      <div className="pair-buttons">
        <button type="button" className="btn" onClick={partner.feed}>Feed</button>
        <button type="button" className="btn" onClick={partner.pet}>Pet</button>
      </div>
    </Window>
  );
}

export default function App() {
  const [print, setPrint] = useState<Print | null>(null);
  const partner = usePartner();

  return (
    <>
      <div className="page" id="top">
        <header className="masthead">
          <h1>
            <img src={cover} width="1920" height="1080" alt="DigiPet. He's back. Developed by DevThree" />
          </h1>
          <nav className="tabs" aria-label="Main">
            {SECTIONS.map(({ id, label }) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </nav>
        </header>

        <Ticker />

        <main>
          <div className="columns">
            <div className="stack">
              <Window title="Welcome" className="welcome">
                <p className="lead">
                  DigiPet puts a Digimon on your Windows desktop. It walks along the taskbar, gets hungry, needs the
                  bathroom and calls you when it wants something, in the style of Digimon World 1.
                </p>
                <ul className="features">
                  <li><PixelIcon name="meat" scale={3} /><p><b>Take care of it</b>Feed it, clean up after it and put it to bed.</p></li>
                  <li><PixelIcon name="battle" scale={3} /><p><b>Train and fight</b>Real-time battles right on your screen.</p></li>
                  <li><PixelIcon name="map" scale={3} /><p><b>Explore the island</b>Wild areas, bosses and secrets.</p></li>
                  <li><PixelIcon name="house" scale={3} /><p><b>Rebuild File City</b>Bring Digimon home and reopen the town.</p></li>
                </ul>
                <div className="actions">
                  <a className="btn btn-big" href={RELEASE.url}>Download for Windows</a>
                  <p>Free. Version {RELEASE.version}, {RELEASE.size}.</p>
                </div>
              </Window>

              <Window id="trailer" title="Trailer">
                <video controls playsInline preload="none" poster={poster} width="1920" height="1080">
                  <source src={TRAILER_URL} type="video/mp4" />
                  <a href={TRAILER_URL}>Download the trailer</a>
                </video>
              </Window>
            </div>

            <aside className="stack">
              <PartnerWindow partner={partner} />
              <Window title="Support" className="support">
                <PixelIcon name="heart" scale={5} />
                <p>Enjoying DigiPet? Join the Tamer Club on Catarse. Monthly supporters get new versions sooner and a chat with the developer.</p>
                <a className="btn" href={SUPPORT_URL} target="_blank" rel="noopener noreferrer">See the plans</a>
              </Window>
              <ul className="badges" aria-label="About this project">
                <li className="badge-godot">Made with Godot</li>
                <li className="badge-windows">Windows 64-bit</li>
                <li className="badge-fan">Fan project</li>
                <li className="badge-free">100% free</li>
              </ul>
            </aside>
          </div>

          <NewGame />
          <WorldMap />
          <FileCity />
          <DigimonChart />

          <Window id="battle" title="Battle" note="A wild Dokunemon appears!">
            <div className="split battle">
              <Screenshot print={PRINTS.battle} onOpen={setPrint} />
              <div className="copy">
                <p>
                  Fights happen in real time, on top of whatever you have open. Your Digimon can handle itself, but you are the
                  trainer: use items, tell it to defend, concentrate or go all out.
                </p>
                <p>The smarter it gets, the more orders it understands. Raise its Brains far enough and you choose every move.</p>
              </div>
              <div className="copy">
                <p>Each win makes it stronger and pays bits, the money you spend in town. It may even learn a skill from the rival.</p>
                <p>When you feel ready, look for the area bosses or sign up for the arena cups.</p>
              </div>
              <Screenshot print={PRINTS.victory} onOpen={setPrint} />
            </div>
          </Window>

          <Window title="Stats and skills">
            <div className="split prints">
              <figure>
                <Screenshot print={PRINTS.stats} onOpen={setPrint} />
                <figcaption>Six stats to train. Part of them can pass on to the next generation as legacy.</figcaption>
              </figure>
              <figure>
                <Screenshot print={PRINTS.skills} onOpen={setPrint} />
                <figcaption>Seven types of skill to learn. Equip three and take them into battle.</figcaption>
              </figure>
            </div>
          </Window>

          <Window id="download" title="Download" note={`Version ${RELEASE.version}`} className="download">
            <div className="download-layout">
              <img src={logo} alt="" width="900" height="760" loading="lazy" />
              <div>
                <a className="btn btn-big" href={RELEASE.url}>{RELEASE.file}</a>
                <p className="fine">Free for Windows (64-bit), {RELEASE.size}.</p>
                <ol>
                  <li>Extract the zip. Keep DigiPet.exe and DigiPet.pck in the same folder.</li>
                  <li>Open DigiPet.exe. There is nothing to install.</li>
                  <li>Answer the question and meet your partner. Right-click it to open the menu.</li>
                </ol>
                <p>Updating from an older version? Replace the files. Your save is kept separately on your PC.</p>
                <details>
                  <summary>Check the file (SHA-256)</summary>
                  <code>{RELEASE.sha256}</code>
                </details>
              </div>
            </div>
          </Window>
        </main>

        <footer>
          {DISCLAIMER.map((line) => (
            <p key={line}>{line}</p>
          ))}
          <p className="fine">
            DigiPet is an unofficial fan game developed by DevThree. It is not affiliated with Bandai Namco or Toei
            Animation.
          </p>
        </footer>
      </div>

      <Taskbar partner={partner} />
      <Lightbox print={print} onClose={() => setPrint(null)} />
    </>
  );
}
