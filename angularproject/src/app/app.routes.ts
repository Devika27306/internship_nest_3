import { Routes } from '@angular/router';
import { About } from './Pages/about/about';
import { Services } from './Pages/services/services';
import { Contact } from './Pages/contact/contact';
import { Home } from './Pages/home/home';
import { Cyber } from './Pages/services/cyber/cyber';
import { Cloud } from './Pages/services/cloud/cloud';
import { Data } from './Pages/services/data/data';
import { Dev } from './Pages/services/dev/dev';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},

    {path: 'about', component: About},
    {path: 'services', component: Services},
    {path: 'contact', component: Contact},
     {path:'cyber',component:Cyber},
    {path:'cloud',component:Cloud},
    {path:'data',component:Data},
    {path:'dev',component:Dev}
    
    
];
