export interface CouponItem {
  code: string;
  kind: 'discount_coupon' | 'invite_code' | string;
  kindLabel: string;
  note: string;
}

export interface UserFeedback {
  status: string;
  statusLabel: string;
  content: string;
}

export interface BrandRecord {
  id: string;
  slug: string;
  name: string;
  archiveOrder: number;
  commercialRank: number | null;
  isPrimaryRecommended: boolean;
  isRecommended: boolean;
  recommendationLabel: string;
  accentColor: string;
  operatingStatus: 'vendor_reported' | 'historical' | string;
  operatingStatusLabel: string;
  operatingSince: string;
  tagline: string;
  entrySummary: string;
  hasCompletePlanTable: boolean;
  planCount: number;
  routes: string[];
  protocols: string[];
  clientMode: 'dual' | 'proprietary' | 'third_party' | 'unknown' | string;
  clientModeLabel: string;
  supportsClash: 'vendor_reported' | 'conditional' | 'unsupported' | 'unknown' | string;
  supportsShadowrocket: 'vendor_reported' | 'conditional' | 'unsupported' | 'unknown' | string;
  deviceLimit: string;
  multiplier: string;
  bandwidthClaim: string;
  payments: string[];
  coupons: CouponItem[];
  affiliateUrl: string;
  alternateUrls: string[];
  evidenceIds: string[];
  evidenceCount: number;
  hasHistoricalTextPerf: boolean;
  userFeedback: UserFeedback | null;
  verifiedDate: string;
  sourceIds: string[];
}

export interface PlanRecord {
  id: string;
  brandId: string;
  brandName: string;
  planName: string;
  billingCycle: string;
  billingCycleLabel: string;
  priceCny: number | null;
  originalPriceCny: number | null;
  monthlyEquivalentCny: number | null;
  currency: string;
  trafficGb: number | null;
  trafficDisplay: string;
  trafficCycle: string;
  trafficCycleLabel: string;
  deviceLimit: string;
  saleStatus: string;
  saleStatusLabel: string;
  sourceId: string;
  verifiedDate: string;
}

export interface RegionRecord {
  id: string;
  slug: string;
  name: string;
  nameEn: string;
  aliases: string[];
  macroRegion: string;
  coord: [number, number];
  summary: string;
  isMacroStudy: boolean;
}

export interface RegionCoverageRecord {
  brandId: string;
  brandName: string;
  regionId: string;
  status: 'verified' | 'vendor_reported' | 'historical' | 'unknown' | 'unsupported' | string;
  statusLabel: string;
  nodesCount: number | null;
  note: string;
}

export interface EvidenceRecord {
  id: string;
  brandId: string;
  brandName: string;
  file: string;
  sourceFileName: string;
  sourceSha256: string;
  width: number;
  height: number;
  sizeBytes: number;
  category: string;
  dataStatus: string;
  dataStatusLabel: string;
  reviewStatus: string;
  reviewStatusLabel: string;
  testedAt: string;
  testedDate: string;
  testedTimeLabel: string;
  timezone: string;
  protocolDisplayed: string;
  toolFamily: string;
  dateConfidence: string;
  title: string;
  caption: string;
  alt: string;
  limitations: string[];
}

export interface ClientRecord {
  id: string;
  slug: string;
  name: string;
  aliases: string[];
  platforms: string[];
  core: string;
  protocols: string[];
  channel: string;
  price: string;
  maintenanceStatus: string;
  warning: string | null;
  summary: string;
}

export interface HistoricalTextPerfRecord {
  id: string;
  brandId: string;
  brandName: string;
  regionName: string;
  latencyMs: number | null;
  downloadMbps: number | null;
  testedDate: string;
  timeSlot: string;
  dataStatus: string;
  dataStatusLabel: string;
  note: string;
}
