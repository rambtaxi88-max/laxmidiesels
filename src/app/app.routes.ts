import { Routes } from '@angular/router';
import { Header } from './header/header';
import { Home } from './home/home';
import { About } from './about/about';
import { Product } from './product/product';
import { ServiceParts } from './service-parts/service-parts';
import { Contact } from './contact/contact';
import { Productview } from './productview/productview';
import { ElectricMotors } from './electric-motors/electric-motors';
import { WaterFire } from './water-fire/water-fire';
import { FireExtinguishers } from './fire-extinguishers/fire-extinguishers';
import { AutomaticFireDrum } from './automatic-fire-drum/automatic-fire-drum';
import { AutomaticFirePlantExtinguisher } from './automatic-fire-plant-extinguisher/automatic-fire-plant-extinguisher';
import { AutomaticFireballBall } from './automatic-fireball-ball/automatic-fireball-ball';
import { AirCompressorRadiatorCooler } from './air-compressor-radiator-cooler/air-compressor-radiator-cooler';
import { IndustrialCompressorOilCooler } from './industrial-compressor-oil-cooler/industrial-compressor-oil-cooler';
import { HydraulicOilCooler } from './hydraulic-oil-cooler/hydraulic-oil-cooler';
import { AluminiumFinHeatExchanger } from './aluminium-fin-heat-exchanger/aluminium-fin-heat-exchanger';
import { CopperFinnedHeatExchanger } from './copper-finned-heat-exchanger/copper-finned-heat-exchanger';
import { ThreeCopperFinnedHeatExchangers } from './three-copper-finned-heat-exchangers/three-copper-finned-heat-exchangers';
import { CompressorCoolingRadiator } from './compressor-cooling-radiator/compressor-cooling-radiator';
import { IndustrialFilterCartridgeCluster } from './industrial-filter-cartridge-cluster/industrial-filter-cartridge-cluster';
import { ColourfulFilterCartridgeCollection } from './colourful-filter-cartridge-collection/colourful-filter-cartridge-collection';
import { ColourfulIndustrialFilterCartridgeCollection } from './colourful-industrial-filter-cartridge-collection/colourful-industrial-filter-cartridge-collection';
import { IndustrialMetalFilterCartridgeCollection } from './industrial-metal-filter-cartridge-collection/industrial-metal-filter-cartridge-collection';
import { IndustrialAirFilterCollection } from './industrial-air-filter-collection/industrial-air-filter-collection';
import { IndustrialFilterCollectionDisplay } from './industrial-filter-collection-display/industrial-filter-collection-display';
import { IndustrialFilterCollectionIsolated } from './industrial-filter-collection-isolated/industrial-filter-collection-isolated';
import { ClusteredCylindricalAirFilters } from './clustered-cylindrical-air-filters/clustered-cylindrical-air-filters';
import { IndustrialFilterCollectiononTransparentBackground } from './industrial-filter-collectionon-transparent-background/industrial-filter-collectionon-transparent-background';
import { IndustrialOilandCartridgeFilters } from './industrial-oiland-cartridge-filters/industrial-oiland-cartridge-filters';
import { CylindricalAirFiltersCollection } from './cylindrical-air-filters-collection/cylindrical-air-filters-collection';
import { PrivacyPolicy } from './privacy-policy/privacy-policy';
import { IndustrialAirCompressorFilterElements } from './industrial-air-compressor-filter-elements/industrial-air-compressor-filter-elements';
import { SpinOnEngineOilFilters } from './spin-on-engine-oil-filters/spin-on-engine-oil-filters';

export const routes: Routes = [
{    path:'header',component:Header},
    { path:'',component:Home
},
{path:'about',component:About},
{path:'product',component:Product},
{path:'ServiceParts',component:ServiceParts},
{path:'contact',component:Contact},
{path:'productview',component:Productview},
{path:'electric-motors',component:ElectricMotors},
{path:'water-fire',component:WaterFire},
{path:'fire-extinguishers',component:FireExtinguishers},
{path:'automatic-fire-drum',component:AutomaticFireDrum},
{path:'automatic-fire-plant-extinguisher',component:AutomaticFirePlantExtinguisher},
{path:'automatic-fireball-ball',component:AutomaticFireballBall},
{path:'air-compressor-radiator-cooler',component:AirCompressorRadiatorCooler},
{path:'industrial-compressor-oil-cooler',component:IndustrialCompressorOilCooler},
{path:'hydraulic-oil-cooler',component:HydraulicOilCooler},
{path:'aluminium-fin-heat-exchanger',component:AluminiumFinHeatExchanger},
{path:'copper-finned-heat-exchanger',component:CopperFinnedHeatExchanger},
{path:'three-copper-finned-heat-exchangers',component:ThreeCopperFinnedHeatExchangers},
{path:'compressor-cooling-radiator',component:CompressorCoolingRadiator},
{path:'industrial-filter-cartridge-cluster',component:IndustrialFilterCartridgeCluster},
{path:'colourful-filter-cartridge-collection',component:ColourfulFilterCartridgeCollection},
{path:'colourful-industrial-filter-cartridge-collection',component:ColourfulIndustrialFilterCartridgeCollection},
{path:'industrial-metal-filter-cartridge-collection',component:IndustrialMetalFilterCartridgeCollection},
{path:'industrial-air-filter-collection',component:IndustrialAirFilterCollection},
{path:'industrial-filter-collection-display',component:IndustrialFilterCollectionDisplay},
{path:'industrial-filter-collection-isolated',component:IndustrialFilterCollectionIsolated},
{path:'clustered-cylindrical-air-filters',component:ClusteredCylindricalAirFilters},
{path:'industrial-filter-collection-on-transparent-background',component:IndustrialFilterCollectiononTransparentBackground},
{path:'industrial-oil-and-cartridge-filters',component:IndustrialOilandCartridgeFilters},
{path:'cylindrical-air-filters-collection',component:CylindricalAirFiltersCollection},
{path:'privacy-policy',component:PrivacyPolicy},
{path:'industrial-air-compressor-filter-elements',component:IndustrialAirCompressorFilterElements},
{path:'spin-on-engine-oil-filters',component:SpinOnEngineOilFilters},
]

