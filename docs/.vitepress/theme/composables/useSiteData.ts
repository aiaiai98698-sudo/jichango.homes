import siteConfig from '../../../../data/site-config.json';
import brandsData from '../../../../data/brands.json';
import plansData from '../../../../data/plans.json';
import regionsData from '../../../../data/regions.json';
import coverageData from '../../../../data/region-coverage.json';
import routesData from '../../../../data/routes.json';
import routeEvidenceData from '../../../../data/route-evidence.json';
import protocolsData from '../../../../data/protocols.json';
import coresData from '../../../../data/cores.json';
import ipTypesData from '../../../../data/ip-types.json';
import clientsData from '../../../../data/clients.json';
import platformsData from '../../../../data/platforms.json';
import compatibilityData from '../../../../data/compatibility.json';
import performanceData from '../../../../data/performance.json';
import availabilityData from '../../../../data/availability.json';
import evidenceData from '../../../../data/evidence.json';
import scenariosData from '../../../../data/scenarios.json';
import factsData from '../../../../data/facts.json';
import riskEventsData from '../../../../data/risk-events.json';
import couponsData from '../../../../data/coupons.json';
import affiliateLinksData from '../../../../data/affiliate-links.json';
import editorialUpdatesData from '../../../../data/editorial-updates.json';

import type {
  BrandRecord,
  PlanRecord,
  RegionRecord,
  RegionCoverageRecord,
  EvidenceRecord,
  ClientRecord,
  HistoricalTextPerfRecord
} from '../types/data';

export function useSiteData() {
  const brands = brandsData.items as BrandRecord[];
  const plans = plansData.items as PlanRecord[];
  const regions = regionsData.items as RegionRecord[];
  const regionCoverage = coverageData.items as RegionCoverageRecord[];
  const evidence = evidenceData.items as EvidenceRecord[];
  const clients = clientsData.items as ClientRecord[];
  const historicalPerf = performanceData.historicalTextRecords as HistoricalTextPerfRecord[];

  const commercialBrands = brands
    .filter((b) => b.commercialRank !== null)
    .sort((a, b) => (a.commercialRank ?? 99) - (b.commercialRank ?? 99));

  const getBrand = (slug: string) => brands.find((b) => b.id === slug || b.slug === slug);
  const getBrandPlans = (slug: string) => plans.filter((p) => p.brandId === slug);
  const getBrandEvidence = (slug: string) => evidence.filter((e) => e.brandId === slug);
  const getBrandHistPerf = (slug: string) => historicalPerf.filter((h) => h.brandId === slug);
  const getBrandCoverage = (slug: string) => regionCoverage.filter((c) => c.brandId === slug);
  const getRegionCoverage = (regionId: string) => regionCoverage.filter((c) => c.regionId === regionId);

  const guangsuyunFixedHomePlans = siteConfig.guangsuyunHomeFixedPlanNames
    .map((name) => plans.find((p) => p.brandId === 'guangsuyun' && p.planName === name))
    .filter((p): p is PlanRecord => Boolean(p));

  return {
    siteConfig,
    brands,
    commercialBrands,
    plans,
    guangsuyunFixedHomePlans,
    regions,
    regionCoverage,
    routes: routesData.items,
    routeEvidence: routeEvidenceData.items,
    protocols: protocolsData.items,
    cores: coresData.items,
    ipTypes: ipTypesData.items,
    clients,
    platforms: platformsData.items,
    compatibility: compatibilityData.items,
    evidence,
    historicalPerf,
    availability: availabilityData.items,
    scenarios: scenariosData.items,
    facts: factsData.items,
    riskEvents: riskEventsData.items,
    coupons: couponsData.items,
    affiliateLinks: affiliateLinksData.items,
    editorialUpdates: editorialUpdatesData.items,
    getBrand,
    getBrandPlans,
    getBrandEvidence,
    getBrandHistPerf,
    getBrandCoverage,
    getRegionCoverage
  };
}
