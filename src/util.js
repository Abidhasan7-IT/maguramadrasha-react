export const say = text => {
  if (!text || !('speechSynthesis' in window)) return

  try {
    speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'ar-SA'
    utterance.rate = 0.75
    utterance.pitch = 1

    const voices = speechSynthesis.getVoices()
    const arabicVoice = voices.find(voice =>
      /^ar[-_]/i.test(voice.lang)
    )

    if (arabicVoice) utterance.voice = arabicVoice
    speechSynthesis.speak(utterance)
  } catch (error) {
    console.error('Unable to read Arabic text:', error)
  }
}
