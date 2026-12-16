// Paths refer to the static audio files under site/assets/audio/atlas/.
export interface AtlasTrack {
  id: string;
  title: string;
  group: 'music' | 'ambience' | 'noise';
  credit: string;
  src: string;
  license: string;
  sourceUrl?: string;
  licenseUrl?: string;
}

export function getAtlasTracks(en: boolean): AtlasTrack[] {
  const original = en ? 'Original synthesis' : '직접 합성한 음원';
  const tracks: Omit<AtlasTrack, 'src'>[] = [
    {
      id: 'afterglow-studies',
      group: 'music',
      title: 'Afterglow Studies',
      credit: en
        ? 'Writing Atlas · Electric piano, bass and drums'
        : 'Writing Atlas · 전자피아노, 베이스, 드럼',
      license: original,
    },
    {
      id: 'soft-rain',
      group: 'ambience',
      title: en ? 'Soft rain' : '잔잔한 빗소리',
      credit: en ? 'Writing Atlas · Synthesized rain' : 'Writing Atlas · 빗방울과 배경 빗소리 합성',
      license: original,
    },
    {
      id: 'brown-noise',
      group: 'noise',
      title: en ? 'Brown noise' : '브라운 노이즈',
      credit: en ? 'Writing Atlas · Filtered noise' : 'Writing Atlas · 저음 중심의 노이즈 합성',
      license: original,
    },
    {
      id: 'goldberg-aria',
      group: 'music',
      title: en ? 'Goldberg Variations · Aria' : '골드베르크 변주곡 · 아리아',
      credit: en
        ? 'J. S. Bach · Kimiko Ishizaka, piano'
        : 'J. S. 바흐 · 피아노 연주 이시자카 기미코',
      license: 'CC0 1.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Goldberg_Variations_BWV_988_01_Aria.flac',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      id: 'blue-hour',
      group: 'music',
      title: en ? 'Blue hour' : '새벽 신시사이저',
      credit: en ? 'Writing Atlas · Soft synthesizer and arpeggios' : 'Writing Atlas · 부드러운 신시사이저와 아르페지오',
      license: original,
    },
    {
      id: 'window-keys',
      group: 'music',
      title: en ? 'Window keys' : '창가의 건반',
      credit: en ? 'Writing Atlas · Slow electric piano' : 'Writing Atlas · 느린 전자피아노',
      license: original,
    },
    {
      id: 'coastal-waves',
      group: 'ambience',
      title: en ? 'Coastal waves' : '해안의 파도',
      credit: en ? 'Writing Atlas · Synthesized waves and surf' : 'Writing Atlas · 파도와 포말 소리 합성',
      license: original,
    },
    {
      id: 'forest-wind',
      group: 'ambience',
      title: en ? 'Forest wind' : '숲을 지나는 바람',
      credit: en ? 'Writing Atlas · Synthesized rustling leaves and wind' : 'Writing Atlas · 나뭇잎과 바람 소리 합성',
      license: original,
    },
    {
      id: 'firelight',
      group: 'ambience',
      title: en ? 'Firelight' : '모닥불',
      credit: en ? 'Writing Atlas · Synthesized crackling fire' : 'Writing Atlas · 불씨가 튀는 소리 합성',
      license: original,
    },
    {
      id: 'pink-noise',
      group: 'noise',
      title: en ? 'Pink noise' : '핑크 노이즈',
      credit: en ? 'Writing Atlas · Pink noise with balanced energy per octave' : 'Writing Atlas · 주파수 대역별 에너지를 균형 있게 조정한 노이즈',
      license: original,
    },
  ];
  return tracks.map((track) => ({ ...track, src: '/audio/atlas/' + track.id + '.mp3' }));
}
