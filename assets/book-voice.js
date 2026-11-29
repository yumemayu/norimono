// Use the same media playback path for both books, with browser speech as a fallback.
function createBookVoice() {
  const player = new Audio();
  let request = 0;

  return {
    stop() {
      request++;
      player.pause();
    },
    play(language, phrase, volume, fallback) {
      const current = ++request;
      player.pause();
      const encoded = window.bookVoiceClips?.[language + '/' + phrase];
      if (!encoded) { fallback(); return; }
      player.src = 'data:audio/mpeg;base64,' + encoded;
      player.volume = volume;
      player.play().catch(() => {
        if (current === request) fallback();
      });
    }
  };
}
