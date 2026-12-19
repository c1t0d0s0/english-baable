let ctx: AudioContext | null = null;

/** うまくいったときの、小さな鈴の音。音を出せない環境では何もしない */
export function chime(notes: number[] = [784, 1047]): void {
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const ac = ctx;
    notes.forEach((freq, i) => {
      const start = ac.currentTime + i * 0.09;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.08, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.4);
      osc.connect(gain).connect(ac.destination);
      osc.start(start);
      osc.stop(start + 0.45);
    });
  } catch {
    /* 音なしで続ける */
  }
}
