import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
  // TODO
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState();

  function EpisodeDetails() {
    if (!selectedEpisode) {
      return (
        <section className="details">
          <h2>Please Select An Episode To Learn More</h2>
          <p></p>
        </section>
      );
    }
  
    return (
      <section className="details">
      <h2>Episode {selectedEpisode.id}</h2>
       <h2>{selectedEpisode.title}</h2>
        <p>{selectedEpisode.description}</p>
      </section>
   );
  }


  function Episodes() {
    return (
      <section className="episodes">
        <h2>Episodes</h2>
        <ul className="episodes">
          {episodes.map((episodes)=> (
            <li key={episodes.id} onClick={() => setSelectedEpisode(episodes)}>
              {episodes.title}
            </li>
          )
          )}
        </ul>
      </section>
    );
  }
  

  return (
    <>
    <header>
      <h1>Dark Echoes</h1>
    </header>
    <main>
      <Episodes />
      <EpisodeDetails />
    </main>
    </>
  );
}
