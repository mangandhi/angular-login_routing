import { Routes } from '@angular/router';
import { TemplateDrivenForm } from './template-driven-form/template-driven-form';
import { ReactiveForm } from './reactive-form/reactive-form';

export const routes: Routes = [
    { path:'login', component:TemplateDrivenForm},
    { path:'reactive', component:ReactiveForm},
    // { path:'', redirectTo:'/login', pathMatch:'full'}
];
