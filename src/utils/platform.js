/**
 * Platform predicates.
 *
 * isWebAudioTapUnsafe() — true on iOS/iPadOS Safari, where routing the
 * <audio> element through createMediaElementSource (the only way to get an
 * FFT tap) makes the audible path run through the AudioContext. On iOS that
 * ties playback to the main-thread-starved context (pitch/speed drift under
 * heavy visualizer frames, jerky transport) AND suspends on lockscreen — and
 * it disables AirPlay / Remote Playback. There we leave <audio> playing to
 * hardware natively and skip the tap (the visualizer then runs time-based,
 * not audio-reactive).
 *
 * Escape hatch for on-device A/B testing: localStorage['force-web-audio-tap'] = '1'.
 */
export function isIOS() {
  if(typeof navigator === 'undefined') return false;
  const p = navigator.platform || '';
  if(/iP(hone|od|ad)/.test(p)) return true;
  // iPadOS 13+ reports as "MacIntel" but exposes touch points
  return p === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1;
}

export function isWebAudioTapUnsafe() {
  try {
    if(localStorage.getItem('force-web-audio-tap') === '1') return false;
  } catch { /* ignore */ }
  return isIOS();
}
