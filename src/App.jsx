import { useState } from "react";
import { episodeList } from "./data";

// Shows all episodes
function EpisodeList({ episodes, onSelectEpisode }) {
  return (
    <section>
      <h2>Episodes</h2>

      <ul>
        {/* Loop through episodes array */}
        {episodes.map((episode) => (
          <li key={episode.id}>
            {/* When clicked, save selected episode */}
            <button onClick={() => onSelectEpisode(episode)}>
              Episode {episode.id}: {episode.title}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Show selected episode details
function EpisodeDetails({ episode }) {
  //If no episode selected yet
  if (!episode) {
    return (
      <section>
        <h2>Select an episode</h2>
        <p>Click an episode from the list to see more details.</p>
      </section>
    );
  }

  // Show selected episode info
  return (
    <section>
      <h2>{episode.title}</h2>
      <p>Episode {episode.id}</p>
      <p>{episode.description}</p>
    </section>
  );
}

// Main app component
export default function App() {
  // Store all episodes
  const episodes = episodeList;

  // State for selected episode
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  return (
    <main>
      <h1>Dark Echoes</h1>

      {/* Episode list component */}
      <EpisodeList episodes={episodes} onSelectEpisode={setSelectedEpisode} />

      {/* Episode detail component */}
      <EpisodeDetails episode={selectedEpisode} />
    </main>
  );
}
