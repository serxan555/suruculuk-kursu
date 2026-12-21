import { describe, expect, it } from 'vitest';
import { assetPath } from './assetPath';

describe('assetPath utiliti', () => {
  it('kök deployda public fayl yolunu olduğu kimi saxlayır', () => {
    expect(assetPath('/images/hero-car.webp', '/')).toBe('/images/hero-car.webp');
  });

  it('GitHub Pages layihə yolu əlavə edir', () => {
    expect(assetPath('/images/hero-car.webp', '/SS555/')).toBe('/SS555/images/hero-car.webp');
    expect(assetPath('images/hero-car.webp', '/SS555/')).toBe('/SS555/images/hero-car.webp');
  });

  it('artıq base ilə başlayan yolu təkrar əlavə etmir', () => {
    expect(assetPath('/SS555/images/hero-car.webp', '/SS555/')).toBe(
      '/SS555/images/hero-car.webp',
    );
  });

  it('xarici URL-ləri və hash-ləri dəyişmir', () => {
    expect(assetPath('https://cdn.example.com/photo.jpg', '/SS555/')).toBe(
      'https://cdn.example.com/photo.jpg',
    );
    expect(assetPath('//cdn.example.com/photo.jpg', '/SS555/')).toBe('//cdn.example.com/photo.jpg');
    expect(assetPath('#main-content', '/SS555/')).toBe('#main-content');
  });
});
