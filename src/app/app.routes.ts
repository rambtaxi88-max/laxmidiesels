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
]

