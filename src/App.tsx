import { useEffect, useRef, useState } from "react";
import { Coffee, Download, Play, X } from "lucide-react";
import { DISCLAIMER, KOFI_URL, RELEASE, SHOTS, TRAILER_URL, type ShotData } from "./content";
import { DifficultyCards } from "./DifficultyCards";
import logo from "./assets/logo-agumon.webp";
import poster from "./assets/poster.webp";
import hero from "./assets/shots/hero.webp";
import machinedramon from "./assets/shots/machinedramon.webp";

type OpenShot = (shot: ShotData) => void;

function Shot({ shot, caption, onOpen, className = "" }: { shot: ShotData; caption?: string; onOpen: OpenShot; className?: string }) {
  return (
    <figure className={`shot ${className}`}>
      <button type="button" onClick={() => onOpen(shot)} aria-label={`Enlarge: ${shot.alt}`}>
        <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" />
      </button>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Lightbox({ shot, onClose }: { shot: ShotData | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (shot) ref.current?.showModal();
  }, [shot]);

  return (
    <dialog ref={ref} className="lightbox" aria-label="Screenshot" onClose={onClose} onClick={() => ref.current?.close()}>
      {shot && <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} />}
      <button type="button" aria-label="Close">
        <X aria-hidden="true" />
      </button>
    </dialog>
  );
}

function DownloadLink({ children }: { children: string }) {
  return (
    <a className="btn btn-main" href={RELEASE.url} download>
      <Download aria-hidden="true" />
      {children}
    </a>
  );
}

export default function App() {
  const [open, setOpen] = useState<ShotData | null>(null);

  return (
    <>
      <header className="nav">
        <a className="brand" href="#top">
          <img src={logo} alt="" width="44" height="37" />
          DigiPet
        </a>
        <nav aria-label="Main">
          <a href="#trailer">Trailer</a>
          <a href="#game">The game</a>
          <a href="#screenshots">Screenshots</a>
          <a href="#support">Support</a>
          <a className="nav-download" href="#download">Download</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" style={{ backgroundImage: `url(${hero})` }}>
          <div className="hero-copy">
            <h1 data-text="DigiPet">DigiPet</h1>
            <p className="tagline">Your partner, back on your screen.</p>
            <p>
              A Digimon that lives on your desktop. It walks along your taskbar, gets hungry, picks fights and
              digivolves, in the style of Digimon World 1.
            </p>
            <div className="actions">
              <DownloadLink>Download for Windows</DownloadLink>
              <a className="btn" href="#trailer">
                <Play aria-hidden="true" />
                Watch the trailer
              </a>
            </div>
            <p className="fine">Free, non-profit fan project. Version {RELEASE.version}, {RELEASE.size}.</p>
          </div>
        </section>

        <section className="band teal" id="trailer">
          <div className="wrap">
            <h2>Watch the trailer</h2>
            <video className="frame" controls playsInline preload="none" poster={poster} width="1920" height="1080">
              <source src={TRAILER_URL} type="video/mp4" />
              <a href={TRAILER_URL}>Download the trailer</a>
            </video>
          </div>
        </section>

        <section className="band grass" id="game">
          <div className="wrap split wide-left">
            <Shot shot={SHOTS.desktop} onOpen={setOpen} />
            <div className="copy">
              <h2>It lives where you work</h2>
              <p>
                Your Digimon walks around on top of your windows. Click to pet it, drag it somewhere else, or right-click
                to open the game menu.
              </p>
              <p>
                It also notices the programs you open. Start Chrome and it might say: “Google Chrome eats a lot of RAM!
                What are you going to look for?” It only looks at program names, and nothing leaves your computer.
              </p>
            </div>
          </div>
          <div className="wrap split care">
            <div className="copy">
              <h2>It needs you</h2>
              <p>
                It calls you when it is hungry, sleepy or needs the bathroom. Take too long with that last one and you
                will be cleaning your screen.
              </p>
              <p>Close the game and time stops, so your partner is just as you left it when you come back.</p>
            </div>
            <Shot shot={SHOTS.hungry} onOpen={setOpen} />
            <Shot shot={SHOTS.yum} onOpen={setOpen} />
          </div>
        </section>

        <section className="band indigo">
          <div className="wrap">
            <h2>“Which of these catches your eye the most?”</h2>
            <p className="lead">
              A new game opens with this question. Your answer sets the difficulty and picks your first partner. Who that
              is, you find out in the game.
            </p>
            <DifficultyCards />
          </div>
        </section>

        <section className="band night">
          <div className="wrap split">
            <div className="copy">
              <h2>63 Digimon to discover</h2>
              <p>
                Train, fight and watch its weight. When your Digimon has lived long enough and reaches the right stats, it
                digivolves on the spot. The Digimon Chart shows what each form asks for, but not who it is.
              </p>
              <p>
                No partner lives forever. A Champion or Ultimate that reaches the end of its life passes part of its
                strength on to the next egg, so each generation can start stronger.
              </p>
            </div>
            <Shot shot={SHOTS.digivolve} onOpen={setOpen} />
          </div>
          <div className="wrap pair">
            <Shot shot={SHOTS.stats} caption="Six stats, plus weight, energy and mood" onOpen={setOpen} />
            <Shot shot={SHOTS.chart} caption="The Digimon Chart fills in as you raise new forms" onOpen={setOpen} />
          </div>
        </section>

        <section className="band dusk">
          <div className="wrap split wide-left">
            <Shot shot={SHOTS.city} onOpen={setOpen} />
            <div className="copy">
              <h2>File City needs you</h2>
              <p>
                The town starts out quiet. Beat Digimon across the island and they move in, opening the item shop, the
                restaurant, the arena, the mine and more.
              </p>
              <p>Train at the gym, grow food in the garden, go fishing, or enter the arena cups.</p>
            </div>
          </div>
          <div className="wrap split wide-right">
            <div className="copy">
              <h2>An island to explore</h2>
              <p>
                Travel from Native Forest to Gear Savanna, Great Canyon, Factorial Town and Mt. Infinity. Each area has
                its own wild Digimon, bosses and stories.
              </p>
            </div>
            <Shot shot={SHOTS.map} onOpen={setOpen} />
          </div>
        </section>

        <section className="band canyon">
          <div className="wrap split wide-left">
            <Shot shot={SHOTS.battle} onOpen={setOpen} />
            <div className="copy">
              <h2>You call the shots</h2>
              <p>
                Fights happen in real time, right on your screen. Your Digimon can handle itself, but you are the trainer:
                use items, tell it to defend, concentrate or go all out.
              </p>
              <p>The smarter it gets, the more orders it understands. Raise its Brains far enough and you choose every move.</p>
            </div>
          </div>
        </section>

        <section className="boss" style={{ backgroundImage: `url(${machinedramon})` }}>
          <div className="wrap">
            <h2>He’s back too.</h2>
            <p>Machinedramon is waiting at Mt. Infinity with 15,000 HP. He is not the last one up there.</p>
          </div>
        </section>

        <section className="band teal" id="screenshots">
          <div className="wrap">
            <h2>More screenshots</h2>
            <div className="gallery">
              <Shot shot={SHOTS.canyon} caption="Fighting in Great Canyon" onOpen={setOpen} />
              <Shot shot={SHOTS.airdramon} caption="A boss fight with Airdramon" onOpen={setOpen} />
              <Shot shot={SHOTS.skills} caption="Pick three skills to take into battle" onOpen={setOpen} />
              <Shot shot={SHOTS.inventory} caption="Food, recovery disks and battle items" onOpen={setOpen} />
              <Shot shot={SHOTS.jijimon} caption="Talking to Jijimon in File City" onOpen={setOpen} />
            </div>
          </div>
        </section>

        <section className="band sky" id="download">
          <div className="wrap split download">
            <img className="big-logo" src={logo} alt="" width="900" height="760" loading="lazy" />
            <div className="copy">
              <h2>Download DigiPet</h2>
              <p className="lead">Free for Windows (64-bit). Version {RELEASE.version}, {RELEASE.size}.</p>
              <DownloadLink>{`Download ${RELEASE.file}`}</DownloadLink>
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
        </section>

        <section className="band agumon" id="support">
          <div className="wrap support">
            <div>
              <h2>Enjoying DigiPet?</h2>
              <p className="lead">
                If you like the project, you can leave a donation on Ko-fi. It is completely optional: the game is free and
                donating doesn’t unlock anything.
              </p>
            </div>
            <a className="btn btn-dark" href={KOFI_URL} target="_blank" rel="noopener noreferrer">
              <Coffee aria-hidden="true" />
              Support on Ko-fi
            </a>
          </div>
        </section>
      </main>

      <footer className="band teal">
        <div className="wrap">
          <div className="disclaimer">
            {DISCLAIMER.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className="fine">
            DigiPet is an unofficial fan game developed by DevThree. It is not affiliated with Bandai Namco or Toei
            Animation.
          </p>
        </div>
      </footer>

      <Lightbox shot={open} onClose={() => setOpen(null)} />
    </>
  );
}
