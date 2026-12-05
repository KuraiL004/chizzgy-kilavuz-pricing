/**
 * ─────────────────────────────────────────────────────────────────────────
 *  PROJECT CONFIG — the only file you edit for a new client proposal.
 *
 *  Language rule: titles / labels in English, descriptions in Azerbaijani.
 *  Money is entered as plain numbers in `client.currency` (default AZN).
 *  Roadmap `paymentPercent` values must add up to 100.
 * ─────────────────────────────────────────────────────────────────────────
 */
import { getPaymentSchedule, summarizePricing, validateProject } from '@/lib/pricing'
import type { ProjectConfig } from './types'

export type * from './types'

export const project: ProjectConfig = {
  client: {
    name: 'Kılavuz MMC',
    logo: undefined, // e.g. '/logos/kilavuz.svg' — falls back to initials
    brandName: 'Kılavuz',
    domain: 'kilavuz.az',
    projectName: 'Corporate Website',
    summary:
      'Kılavuz MMC üçün müasir, sürətli və mobil uyğun korporativ veb-saytın hazırlanması — strategiyadan yayıma qədər.',
    date: '2026-12-05',
    validUntil: '2026-12-19',
    currency: 'AZN',
  },

  agency: {
    name: 'Chizzgy Studio',
    tagline: 'Creative video & web studio',
    email: 'hello@chizzgy.studio',
    phone: '+994 50 000 00 00',
    website: 'chizzgy.studio',
    address: 'Bakı, Azərbaycan',
    instagram: '@chizzgy.studio',
    contactPerson: 'Chizzgy Team',
    contactRole: 'Project Lead',
  },

  roadmap: {
    phases: [
      {
        id: 'discovery',
        title: 'Discovery',
        description:
          'Biznes məqsədlərinizi, hədəf auditoriyanızı və rəqiblərinizi araşdırırıq. Saytın strukturu və məzmun planı birlikdə təsdiqlənir.',
        durationWeeks: 2,
        deliverables: [
          'Brif və müsahibə sessiyası',
          'Rəqib və auditoriya analizi',
          'Saytın strukturu (sitemap)',
          'Layihə təqvimi və məsuliyyət bölgüsü',
        ],
        paymentPercent: 40,
        paymentTrigger: 'Müqavilə imzalandıqda (avans)',
      },
      {
        id: 'design',
        title: 'Design',
        description:
          'Brendinizə uyğun vizual dil yaradılır: əvvəlcə wireframe-lər, sonra bütün səhifələrin yüksək keyfiyyətli dizaynı.',
        durationWeeks: 3,
        deliverables: [
          'Wireframe-lər (desktop və mobil)',
          'UI dizayn sistemi: rənglər, şriftlər, komponentlər',
          'Bütün səhifələrin Figma dizaynı',
          '2 düzəliş mərhələsi',
        ],
        paymentPercent: 0,
      },
      {
        id: 'development',
        title: 'Development',
        description:
          'Təsdiqlənmiş dizayn sürətli, təhlükəsiz və mobil uyğun sayta çevrilir. Məzmunu özünüz idarə edə biləcəyiniz CMS qurulur.',
        durationWeeks: 4,
        deliverables: [
          'Responsiv frontend (bütün ekranlar üçün)',
          'CMS inteqrasiyası',
          'Əlaqə forması və e-poçt bildirişləri',
          'Test serverində demo versiya',
        ],
        paymentPercent: 30,
        paymentTrigger: 'Dizayn təsdiqləndikdə, proqramlaşdırma başlayanda',
      },
      {
        id: 'content',
        title: 'Content',
        description:
          'Mətnlər, şəkillər və xidmət təsvirləri sayta yerləşdirilir. Axtarış sistemləri üçün başlıqlar və meta məlumatlar hazırlanır.',
        durationWeeks: 2,
        deliverables: [
          'Mətnlərin redaktəsi (AZ / EN)',
          'Şəkillərin optimallaşdırılması',
          'Əsas SEO ayarları və meta teqlər',
          'Google Analytics quraşdırılması',
        ],
        paymentPercent: 0,
      },
      {
        id: 'launch',
        title: 'Launch',
        description:
          'Son yoxlamalardan sonra sayt domeninizdə yayımlanır. Komandanıza CMS-dən istifadə üzrə təlim keçirilir.',
        durationWeeks: 1,
        deliverables: [
          'Son keyfiyyət yoxlaması (QA)',
          'Domen, hostinq və SSL qoşulması',
          'CMS üzrə təlim sessiyası',
          'Bütün fayl və girişlərin təhvil verilməsi',
        ],
        paymentPercent: 30,
        paymentTrigger: 'Sayt canlı yayıma çıxdıqda',
      },
      {
        id: 'support',
        title: 'Support',
        description:
          'Yayımdan sonra bir ay ərzində saytın stabil işləməsini izləyirik və kiçik düzəlişləri ödənişsiz edirik.',
        durationWeeks: 4,
        deliverables: [
          '1 ay texniki dəstək',
          'Kiçik mətn və vizual düzəlişlər',
          'Performans və təhlükəsizlik monitorinqi',
          'Yekun hesabat və tövsiyələr',
        ],
        paymentPercent: 0,
      },
    ],
  },

  sitemap: {
    pages: [
      {
        id: 'home',
        title: 'Home',
        path: '/',
        description:
          'Ziyarətçinin ilk tanış olduğu səhifə: əsas təklif, xidmətlər, nəticələr və müraciət çağırışı.',
        previewId: 'home',
        screenshots: [
          {
            src: '/inspiration/home-hero.svg',
            alt: 'Large hero with bold headline',
            caption: 'Böyük başlıq və aydın CTA',
          },
          {
            src: '/inspiration/home-grid.svg',
            alt: 'Services grid layout',
            caption: 'Xidmətlər üçün kart düzümü',
          },
          {
            src: '/inspiration/home-stats.svg',
            alt: 'Stats band with numbers',
            caption: 'Rəqəmlərlə nəticələr bloku',
          },
        ],
      },
      {
        id: 'about',
        title: 'About',
        path: '/about',
        description: 'Şirkətin hekayəsi, missiyası, dəyərləri və komandası.',
        previewId: 'about',
        children: [
          {
            id: 'team',
            title: 'Team',
            path: '/about/team',
            description: 'Komanda üzvlərinin profilləri və təcrübəsi.',
            previewId: 'about',
          },
        ],
      },
      {
        id: 'services',
        title: 'Services',
        path: '/services',
        description: 'Bütün xidmətlərin icmalı, iş prosesi və tez-tez verilən suallar.',
        previewId: 'services',
        children: [
          {
            id: 'service-detail',
            title: 'Service Detail',
            path: '/services/consulting',
            description: 'Hər xidmət üçün ayrıca səhifə: proses, üstünlüklər və nümunələr.',
            previewId: 'service-detail',
          },
        ],
      },
      {
        id: 'portfolio',
        title: 'Portfolio',
        path: '/portfolio',
        description: 'Tamamlanmış layihələr, kateqoriyalara görə filtr və ətraflı baxış.',
        previewId: 'portfolio',
        children: [
          {
            id: 'case-study',
            title: 'Case Study',
            path: '/portfolio/case-study',
            description: 'Seçilmiş layihənin ətraflı hekayəsi: problem, həll və nəticə.',
          },
        ],
      },
      {
        id: 'blog',
        title: 'Blog',
        path: '/blog',
        description: 'Xəbərlər, məqalələr və sektor üzrə faydalı məsləhətlər.',
        previewId: 'blog',
        children: [
          {
            id: 'article',
            title: 'Article',
            path: '/blog/article',
            description: 'Tək məqalə səhifəsi: oxunaqlı tipoqrafiya və paylaşım düymələri.',
          },
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        path: '/contact',
        description: 'Əlaqə forması, ofis ünvanı, xəritə və iş saatları.',
        previewId: 'contact',
      },
    ],
  },

  pricing: {
    items: [
      {
        title: 'Discovery & Strategy',
        description: 'Brif, auditoriya və rəqib analizi, saytın strukturu və məzmun planı.',
        price: 800,
      },
      {
        title: 'UX/UI Design',
        description: '10 səhifəyə qədər wireframe və tam vizual dizayn — desktop və mobil.',
        price: 2400,
      },
      {
        title: 'Web Development',
        description: 'Responsiv frontend, animasiyalar və sürət optimallaşdırması.',
        price: 3800,
      },
      {
        title: 'CMS Integration',
        description: 'Məzmunu kod bilmədən idarə etmək üçün rahat admin panel.',
        price: 1200,
      },
      {
        title: 'Content & SEO Setup',
        description: 'Mətnlərin yerləşdirilməsi, şəkillərin optimallaşdırılması, əsas SEO.',
        price: 900,
      },
      {
        title: 'Launch & Support',
        description: 'Yayım, komanda üçün təlim və bir aylıq texniki dəstək.',
        price: 500,
      },
    ],
    discount: {
      label: 'Early Approval',
      description: 'Təklif etibarlılıq müddəti ərzində təsdiqləndikdə.',
      type: 'percent',
      value: 10,
    },
    included: [
      'Bütün səhifələrin dizaynı və proqramlaşdırılması',
      'Mobil və planşet uyğunluğu',
      'CMS admin paneli və istifadə təlimi',
      'SSL sertifikatı və əsas SEO ayarları',
      '2 dizayn düzəliş mərhələsi',
      '1 ay ödənişsiz texniki dəstək',
    ],
    excluded: [
      'Domen və hostinq xərcləri (illik ödəniş)',
      'Peşəkar foto və video çəkiliş',
      'Ödənişli şriftlər və stok şəkillər',
      'Reklam kampaniyaları (Google, Meta)',
      'Razılaşdırılmış həcmdən əlavə səhifələr',
    ],
  },
}

/* ── Derived values — computed automatically, do not edit ─────────────── */

export const pricingSummary = summarizePricing(project.pricing)

export const paymentSchedule = getPaymentSchedule(project.roadmap.phases, pricingSummary.total)

if (import.meta.env.DEV) {
  for (const problem of validateProject(project.roadmap.phases, project.sitemap)) {
    console.warn(`[project.ts] ${problem}`)
  }
}
