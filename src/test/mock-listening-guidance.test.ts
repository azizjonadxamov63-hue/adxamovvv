// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';

const html = readFileSync('public/full-mock-1.html', 'utf8');
const start = html.indexOf('let listeningGuidePlayer=');
const end = html.indexOf('const LISTENING_AUDIO=', start);

function openGuide() {
  document.body.innerHTML = '<button id="startListening">Listening</button><div id="modalOverlay"><div id="modalBox"></div></div>';
  const overlay = document.getElementById('modalOverlay');
  const box = document.getElementById('modalBox');
  if (!overlay || !box) throw new Error('Missing test elements');
  const begin = vi.fn();
  const destroy = vi.fn();
  Object.assign(window, { YT: { Player: function () { return { destroy }; } } });
  const show = (content: string) => { box.innerHTML = content; overlay.classList.add('open'); };
  const close = () => overlay.classList.remove('open');
  new Function('showModal', 'closeModal', 'startListening', 'modalOverlay', html.slice(start, end))(show, close, begin, overlay);
  document.getElementById('startListening')?.click();
  return { begin, destroy, overlay };
}

afterEach(() => { vi.useRealTimers(); document.body.innerHTML = ''; });

describe('Mock Listening pre-test guidance', () => {
  it('does not start the exam until Start Listening is clicked', () => {
    vi.useFakeTimers();
    const { begin, destroy, overlay } = openGuide();
    expect(begin).not.toHaveBeenCalled();
    document.getElementById('mGo')?.click();
    expect(begin).toHaveBeenCalledTimes(1);
    expect(destroy).toHaveBeenCalledTimes(1);
    expect(overlay.classList.contains('open')).toBe(false);
  });

  it('returning from instructions does not start the exam', () => {
    vi.useFakeTimers();
    const { begin, overlay } = openGuide();
    document.getElementById('mCancel')?.click();
    expect(begin).not.toHaveBeenCalled();
    expect(overlay.classList.contains('open')).toBe(false);
  });

  it('unavailable video falls back to instructions without starting the exam', () => {
    vi.useFakeTimers();
    const { begin, destroy } = openGuide();
    vi.advanceTimersByTime(12000);
    expect(document.getElementById('listeningGuideVideo')?.classList.contains('hide')).toBe(true);
    expect(destroy).toHaveBeenCalledTimes(1);
    expect(begin).not.toHaveBeenCalled();
    document.getElementById('mGo')?.click();
    expect(begin).toHaveBeenCalledTimes(1);
  });
});