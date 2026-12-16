import materials from '@/data/ontology-materials.json';

export interface RevisedSlide {
  width: number;
  height: number;
  sha256: string;
  audio?: { durationSeconds: number; originalPart: string; sha256: string };
}
interface Deck {
  title: string;
  chapter: string;
  file: string;
  previews: Record<string, RevisedSlide>;
}
interface DocumentSource { title: string; url: string; source: string; index: string }
interface LocalizedText { ko: string; en: string }
interface PdfSource extends DocumentSource {
  embed?: true;
  pages?: { page: number; guide: LocalizedText }[];
}
interface Recording extends DocumentSource {
  kind: 'youtube' | 'video';
  src: string;
  guide: LocalizedText;
  readerPanel?: true;
  chapters?: { source: string; items: { seconds: number; label: LocalizedText }[] };
}
interface Guide { title: string; url: string }
interface PublicSlideDeck extends DocumentSource {
  format: 'pdf' | 'web';
  embed?: string;
  download?: string;
  image?: { url: string; width: number; height: number; alt: LocalizedText; sha256?: string };
}
interface PublicSlide {
  deck: string;
  page?: number;
  guide: LocalizedText;
}
interface RelatedLecture {
  title: string;
  source: string;
  guide: LocalizedText;
  links: { label: LocalizedText; href: string }[];
  pdfPreview?: string;
}
interface EpisodeSources {
  deck?: string;
  slide?: number;
  pdf?: string;
  pdfPage?: number;
  video?: string;
  guides?: string[];
  publicSlide?: PublicSlide;
  relatedLectures?: RelatedLecture[];
}

export const ontologyMaterials = materials as {
  revision: string;
  course: string;
  decks: Record<string, Deck>;
  pdfs: Record<string, PdfSource>;
  videos: Record<string, Recording>;
  guides: Record<string, Guide>;
  publicSlideDecks: Record<string, PublicSlideDeck>;
  episodes: Record<string, EpisodeSources>;
  stanfordPreviewPages: Record<string, number>;
};

export const ontologySlideAsset = (deck: string, page: number) =>
  `/assets/ontology/revised/${deck}-${String(page).padStart(3, '0')}`;
