import { useState } from "react";
import { episodeList } from "./data";

function EpisodeList({ episodes, slectedEpisode, onSelectEpisode }) {
  return (
    <section>
      <h2>Episodes</h2>

      <ul>
        {episodes.map((episode) => (
          <li key={episode.id}>
            <button onClick={() => onSelectEpisode(episode)}>
              Episode {episode.id}: {episode.title}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function EpisodeDetails({ episode }) {
  if (!episode) {
    return (
      <section>
        <h2>Select an episode</h2>
        <p>Click an episode from the list to see more details.</p>
      </section>
    );
  }

  return (
    <section>
      <h2>{episode.title}</h2>
      <p>Episode {episode.id}</p>
      <p>{episode.description}</p>
    </section>
  );
}

export default function App() {
  // TODO
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  return (
    <main>
      <h1>Dark Echoes</h1>

      <EpisodeList
        episodes={episodes}
        selectedEpisode={selectedEpisode}
        onSelectEpisode={setSelectedEpisode}
      />

      <EpisodeDetails episode={selectedEpisode} />
    </main>
  );
}
