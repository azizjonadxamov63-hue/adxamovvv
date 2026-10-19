// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';

const html = readFileSync('public/full-mock-1.html', 'utf8');

function setup() {
  document.body.innerHTML = '<div id="modalOverlay"><div id="modalBox"></div></div><button id="startReading"></button><button id="startWriting"></button>';
  const overlay = document.getElementById('modalOverlay');
  const box = document.getElementById('modalBox');
  if (!overlay || !box) throw new Error('Missing guide elements');
  const destroy = vi.fn();
  let failVideo = () => {};
  Object.assign(window, { YT: { Player: function (_id: string, options: { events: { onError: () => void } }) {
    failVideo = options.events.onError;
    return { destroy };
  } } });
  const showModal = (content: string) => { box.innerHTML = content; overlay.classList.add('open'); };
  const closeModal = () => overlay.classList.remove('open');
  const start = html.indexOf('let sectionGuidePlayer=');
  const end = html.indexOf('/* END SECTION GUIDANCE */', start);
  if (start < 0 || end < 0) throw new Error('Section guidance not found');
  const open = new Function('showModal', 'closeModal', 'modalOverlay', 'showHome', html.slice(start, end) + ';return showSectionGuide;')(showModal, closeModal, overlay, vi.fn());
  return { open, destroy, failVideo: () => failVideo(), overlay };
}

afterEach(() => { vi.useRealTimers(); document.body.innerHTML = ''; });

describe.each(['Reading', 'Writing'])('Mock %s guidance', (section) => {
  it('starts the section only after its Start button, disposing tutorial playback', () => {
    vi.useFakeTimers();
    const { open, destroy, overlay } = setup();
    const begin = vi.fn();
    open(section, begin);
    expect(begin).not.toHaveBeenCalled();
    document.getElementById('mGo')?.click();
    expect(begin).toHaveBeenCalledTimes(1);
    expect(destroy).toHaveBeenCalledTimes(1);
    expect(overlay.classList.contains('open')).toBe(false);
  });

  it('falls back on video errors without starting, and still allows Start', () => {
    vi.useFakeTimers();
    const { open, failVideo, destroy } = setup();
    const begin = vi.fn();
    open(section, begin);
    failVideo();
    expect(document.getElementById('sectionGuideVideo')?.classList.contains('hide')).toBe(true);
    expect(destroy).toHaveBeenCalledTimes(1);
    expect(begin).not.toHaveBeenCalled();
    document.getElementById('mGo')?.click();
    expect(begin).toHaveBeenCalledTimes(1);
  });

  it('does not start the section on timeout or Back', () => {
    vi.useFakeTimers();
    const { open, overlay } = setup();
    const begin = vi.fn();
    open(section, begin);
    vi.advanceTimersByTime(12000);
    expect(begin).not.toHaveBeenCalled();
    document.getElementById('mCancel')?.click();
    expect(begin).not.toHaveBeenCalled();
    expect(overlay.classList.contains('open')).toBe(false);
  });
});