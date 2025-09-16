import { Routes } from '@angular/router';
import { Homepage } from './homepage/homepage';

import { ErrorPage } from './component/notfound-page/error-page';

import { Contact } from './page/contact/contact';
import { About } from './page/about/about';
import { CardAdded } from './card-lists/card-added';



export const routes: Routes = [
    {
        path: '',
        component: Homepage
    },
    {
        path:'cart',
        component:CardAdded
    },
    {
        path:'about',
        component:About
    },
  
    {
        path:'contact',
        component:Contact
    },
    
    {
        path:'**',
        component:ErrorPage
    },
];
