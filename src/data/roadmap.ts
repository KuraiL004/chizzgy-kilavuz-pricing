import type { Character } from './types'

/*
 * Phase maps (Yol Haritası › Detaylar) and the "Bu aşamanın sonunda elinizde"
 * lists. Every map is drawn from this file.
 *
 * Each phase has an invisible order grid of `cols` columns. A step sits at
 * `start` (1-based) and covers `span` columns. Position only shows ORDER and
 * which work runs in PARALLEL: no dates, weeks or durations, and nothing
 * on the page may suggest that a longer bar takes longer.
 */

export interface MapStep {
  /** Short name shown in the bar. */
  label: string
  /** Hover / focus text. Business language, no technical terms. */
  detail?: string
  /** First column, 1-based. */
  start: number
  /** Number of columns covered. */
  span: number
}

export interface MapApproval {
  /** Short label next to the lime diamond, e.g. "Çekim planı onayı". */
  label: string
  /** The diamond sits where this column ends (1-based). */
  col: number
  /** Which side of the diamond the label goes. Defaults to left. */
  side?: 'left' | 'right'
  detail?: string
}

/** A small grey "↳" note under the bars, e.g. a dependency on another lane. */
export interface MapNote {
  text: string
  start: number
  span: number
}

export interface MapLane {
  name: string
  /** One line under the name. */
  sub?: string
  /** Lane colour and the mascot head in front of the name. */
  character: Character
  steps: MapStep[]
  approvals?: MapApproval[]
  notes?: MapNote[]
}

export interface PhaseMapData {
  /** Invisible order grid; widen it when bars get too narrow to read. */
  cols: number
  /** Small line under "Başlangıç". */
  start: string
  lanes: MapLane[]
  /** "Bu aşamanın sonunda elinizde": also shown on the overview cards. */
  outcomes: string[]
}

export const phaseMaps: Record<string, PhaseMapData> = {
  'phase-1': {
    cols: 12,
    start: 'Sözleşme imzası ve Aşama 1 avansı',
    outcomes: ['2 marka kitabı', '2 pazarlama stratejisi', 'Web sitesinin planı ve metinleri'],
    lanes: [
      {
        name: 'Marka kitapları',
        sub: 'Kılavuz ve Duvar Kağıdı',
        character: 'pink',
        approvals: [
          { label: 'Görsel yön onayı', col: 2, detail: 'Ara görüşme: moodboard onayı' },
          {
            label: 'Logo, renk ve yazı tipi onayı',
            col: 4,
            side: 'right',
            detail: 'Ara görüşme: temel kimlik onayı',
          },
        ],
        steps: [
          { label: 'İlham panosu ve görsel yön', start: 1, span: 2 },
          { label: 'Logo, renk ve yazı tipi', start: 3, span: 2 },
          {
            label: 'Marka sesi ve ton',
            detail: 'Markanın nasıl konuştuğu: ses ve ton',
            start: 5,
            span: 2,
          },
          { label: 'Grafik öğeler ve grid', start: 7, span: 2 },
          { label: 'Uygulama örnekleri', start: 9, span: 2 },
          { label: 'Marka kitabının son hali', start: 11, span: 2 },
        ],
      },
      {
        name: 'Pazarlama stratejileri',
        sub: 'Kılavuz ve Duvar Kağıdı',
        character: 'green',
        approvals: [
          { label: 'Konumlandırma onayı', col: 5, detail: 'Ara görüşme: konumlandırma onayı' },
          { label: 'Bütçe onayı', col: 9, detail: 'Ara görüşme: bütçe onayı' },
        ],
        steps: [
          { label: 'Pazar ve rakip analizi', start: 1, span: 2 },
          { label: 'Hedef kitle ve persona', start: 3, span: 1 },
          {
            label: 'Konumlandırma ve markanın farkı',
            detail: 'Markanın pazardaki yeri ve rakiplerden farkı',
            start: 4,
            span: 2,
          },
          { label: 'Hedefler ve başarı ölçütleri', start: 6, span: 2 },
          { label: 'Kanal ve bütçe dağılımı', start: 8, span: 2 },
          {
            label: 'İçerik temaları',
            detail: 'Paylaşımların dayanacağı ana konular',
            start: 10,
            span: 1,
          },
          { label: 'İçerik takvimi', start: 11, span: 1 },
          { label: 'Analitik ve raporlama', start: 12, span: 1 },
        ],
      },
      {
        name: 'Web sitesi planı',
        sub: 'Türkçe ve Azerbaycanca',
        character: 'blue',
        steps: [
          { label: 'Site haritası', detail: 'Site haritasının son hali', start: 1, span: 2 },
          { label: 'URL yapısı', detail: 'Google’a uygun sayfa adresleri', start: 3, span: 1 },
          { label: 'Sayfa iskeletleri', start: 4, span: 2 },
          {
            label: 'Site metinleri',
            detail: 'Metinlerin son hali konumlandırma onayından sonra yazılır.',
            start: 6,
            span: 4,
          },
        ],
        notes: [{ text: 'Metinler konumlandırma onayından sonra yazılır', start: 6, span: 5 }],
      },
    ],
  },

  'phase-2': {
    cols: 8,
    start: 'Aşama 2 avansı',
    outcomes: [
      'Web sitesinin tasarımı',
      'Sitenin altyapısı ve sunucusu',
      '2 pilot video paketi: 8 video + 4 post',
      'Görsel ve video kullanım rehberi',
    ],
    lanes: [
      {
        name: 'Web sitesi tasarımı',
        sub: 'TR ve AZ aynı tasarım',
        character: 'pink',
        steps: [
          {
            label: 'Site tasarımı · TR ve AZ, tüm sayfa şablonları',
            detail: 'Önce Türkçe site tasarlanır, Azerbaycanca sürüm aynı tasarımla hazırlanır.',
            start: 1,
            span: 4,
          },
        ],
        notes: [{ text: 'Onaylanan marka kitabıyla başlar', start: 1, span: 4 }],
      },
      {
        name: 'Web sitesi altyapısı',
        sub: 'Sunucu, yönetim paneli, Google',
        character: 'blue',
        steps: [
          {
            label: 'Alan adı, sunucu, yönetim paneli',
            detail: 'Alan adı, sunucu ve içerik yönetim paneli seçimi; sunucu kurulumu',
            start: 1,
            span: 2,
          },
          { label: 'Sitenin arka plan altyapısı', start: 3, span: 4 },
          {
            label: 'Google için sayfa başlıkları',
            detail:
              'Sayfa başlıkları ve Google açıklamaları; Google’ın şirketinizi doğru tanıması için yapısal bilgiler',
            start: 7,
            span: 2,
          },
        ],
      },
      {
        name: 'Pilot videolar',
        sub: '2 paket · 8 video + 4 post',
        character: 'orange',
        approvals: [
          {
            label: 'Çekim planı onayı',
            col: 2,
            detail: 'Ara görüşme: çekim öncesi hazırlık onayı',
          },
          { label: 'Videoların son hali', col: 5, detail: 'Ara görüşme: final onay' },
        ],
        steps: [
          {
            label: 'Görsel yön',
            detail: 'Video ve fotoğraf için görsel yön',
            start: 1,
            span: 1,
          },
          {
            label: 'Senaryo',
            detail: 'Senaryo ve dikkat çeken açılışlar',
            start: 2,
            span: 1,
          },
          { label: 'Çekim', start: 3, span: 1 },
          { label: 'Montaj ve post tasarımı', start: 4, span: 2 },
          {
            label: 'Görsel ve video kullanım rehberi',
            detail: 'Pilot videolardan çıkarılır; aşama bitmeden hazır olur.',
            start: 6,
            span: 2,
          },
        ],
        notes: [
          {
            text: 'Çekim gününde site için ürün ve mekân fotoğrafları da çekilir',
            start: 3,
            span: 4,
          },
        ],
      },
    ],
  },

  'phase-3': {
    cols: 7,
    start: 'Aşama 3 avansı',
    outcomes: [
      'Site Türkçe ve Azerbaycanca yayında',
      'Ziyaretçi ölçümü ve Google kaydı',
      'Yayın planı',
    ],
    lanes: [
      {
        name: 'Web sitesi',
        sub: 'Tamamlama ve yayın',
        character: 'blue',
        steps: [
          {
            label: 'Tasarım ve altyapı birleştirilir',
            detail: 'Azerbaycanca sürüm, Türkçe sürümün üzerine kurulur',
            start: 1,
            span: 1,
          },
          {
            label: 'TR ve AZ sürümlerinin doğru ülkede çıkması',
            detail: 'Türkçe ve Azerbaycanca sürümlerin Google’da doğru ülkede çıkması',
            start: 2,
            span: 1,
          },
          {
            label: 'Sitenin hızı',
            detail: 'Sitenin hızlı açılması için iyileştirme',
            start: 3,
            span: 1,
          },
          {
            label: 'Telefon, tablet ve bilgisayar testleri',
            detail: 'Hata kontrolü; telefon, tablet ve bilgisayarda deneme',
            start: 4,
            span: 1,
          },
          { label: 'Yayına alma ve güvenlik sertifikası', start: 5, span: 1 },
          { label: 'Ziyaretçi ölçümü ve Google’a kayıt', start: 6, span: 1 },
          {
            label: 'Yayın sonrası kontrol',
            detail: 'Yayın sonrası hız ve Google’da görünürlük kontrolü',
            start: 7,
            span: 1,
          },
        ],
      },
    ],
  },
}
