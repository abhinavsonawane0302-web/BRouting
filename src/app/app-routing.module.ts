import { NgModule } from "@angular/core";
import { Router, RouterModule, Routes } from "@angular/router";
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { FairsComponent } from './components/fairs/fairs.component';
import { HomeComponent } from './components/home/home.component';



const routes : Routes = [

    {
        path : 'home',
        component : HomeComponent
    },
     {
        path : 'about',
        component : AboutComponent
    },
     {
        path : 'contact',
        component : ContactComponent
    },
     {
        path : 'fairs',
        component : FairsComponent
    }


]

@NgModule({
    imports : [RouterModule.forRoot(routes)],
    exports  : [RouterModule]
})

export class AppRoutingModule{}
