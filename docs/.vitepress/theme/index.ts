import type { Theme } from 'vitepress';
import OrbitLayout from './layouts/OrbitLayout.vue';
import OrbitHero from './components/OrbitHero.vue';
import GuangsuyunFlagshipPlans from './components/GuangsuyunFlagshipPlans.vue';
import OAtlasExplorer from './components/OAtlasExplorer.vue';
import ORouteDiagramGallery from './components/ORouteDiagramGallery.vue';
import OScopeReport from './components/OScopeReport.vue';
import OMatrixExplorer from './components/OMatrixExplorer.vue';
import BrandDirectory from './components/BrandDirectory.vue';
import PricingTable from './components/PricingTable.vue';
import ToolsHub from './components/ToolsHub.vue';
import EvidenceGallery from './components/EvidenceGallery.vue';
import AffiliateCta from './components/AffiliateCta.vue';
import StatusBadge from './components/StatusBadge.vue';
import BrandOfferCard from './components/BrandOfferCard.vue';
import './styles/orbit.css';

export default {
  Layout: OrbitLayout,
  enhanceApp({ app }) {
    app.component('OrbitHero', OrbitHero);
    app.component('GuangsuyunFlagshipPlans', GuangsuyunFlagshipPlans);
    app.component('OAtlasExplorer', OAtlasExplorer);
    app.component('ORouteDiagramGallery', ORouteDiagramGallery);
    app.component('OScopeReport', OScopeReport);
    app.component('OMatrixExplorer', OMatrixExplorer);
    app.component('BrandDirectory', BrandDirectory);
    app.component('PricingTable', PricingTable);
    app.component('ToolsHub', ToolsHub);
    app.component('EvidenceGallery', EvidenceGallery);
    app.component('AffiliateCta', AffiliateCta);
    app.component('StatusBadge', StatusBadge);
    app.component('BrandOfferCard', BrandOfferCard);
  }
} satisfies Theme;
