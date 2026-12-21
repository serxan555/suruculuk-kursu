import { describe, expect, it } from 'vitest';
import { revealClipPath, revealRadius } from './themeReveal';

describe('temanın dairəvi açılması', () => {
  it('radius pəncərənin ən uzaq küncünə çatır', () => {
    expect(revealRadius({ x: 0, y: 0 }, 100, 100)).toBe(142);
  });

  it('radius ən uzaq tərəfə görə hesablanır', () => {
    expect(revealRadius({ x: 282, y: 60 }, 360, 640)).toBe(Math.ceil(Math.hypot(282, 580)));
    expect(revealRadius({ x: 50, y: 50 }, 100, 100)).toBe(71);
  });

  it('clip-path düymənin mərkəzində böyüyən dairədir', () => {
    expect(revealClipPath({ x: 282, y: 60 }, 0)).toBe('circle(0px at 282px 60px)');
    expect(revealClipPath({ x: 282, y: 60 }, 645)).toBe('circle(645px at 282px 60px)');
  });
});
