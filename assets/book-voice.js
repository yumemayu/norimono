// Use the same media playback path for both books, with browser speech as a fallback.
function createBookVoice(directory) {
  const player = new Audio();
  const base = new URL(directory, document.baseURI);
  let request = 0;

  return {
    stop() {
      request++;
      player.pause();
    },
    play(language, phrase, volume, fallback) {
      const current = ++request;
      player.pause();
      player.src = new URL(language + '/' + encodeURIComponent(phrase) + '.mp3', base).href;
      player.volume = volume;
      player.play().catch(() => {
        if (current === request) fallback();
      });
    }
  };
}
