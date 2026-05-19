import { NgModule } from '@angular/core';
import { RouterModule, Routes, PreloadAllModules } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard';
import { popularComponent } from './pages/popular/popular';
import { aboutComponent } from './pages/about/about';
import { ProductsComponent } from './pages/products/products';
import { SourceComponent } from './pages/source/source';
import { CartComponent } from './pages/cart/cart';
import { contactComponent } from './pages/contact/contact';
import { profileComponent } from './pages/profile/profile';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { BlogComponent } from './pages/blog/blog';

export const routes: Routes = [
  // ✅ DEFAULT
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // ✅ HOME
  {
    path: 'home',
    component: DashboardComponent,
    runGuardsAndResolvers: 'always',
  },

  // ✅ OTHER PAGES (ALL FIXED)
  {
    path: 'popular',
    component: popularComponent,
    runGuardsAndResolvers: 'always',
  },
  {
    path: 'about',
    component: aboutComponent,
    runGuardsAndResolvers: 'always',
  },
  {
    path: 'products',
    component: ProductsComponent,
    runGuardsAndResolvers: 'always',
  },
  {
    path: 'source',
    component: SourceComponent,
    runGuardsAndResolvers: 'always',
  },
  {
    path: 'cart',
    component: CartComponent,
    runGuardsAndResolvers: 'always',
  },
  {
    path: 'contact',
    component: contactComponent,
    runGuardsAndResolvers: 'always',
  },
  {
    path: 'blogs',
    component: BlogComponent,
    runGuardsAndResolvers: 'always',
  },

  // AUTH
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  { path: 'profile', component: profileComponent },

  { path: '**', redirectTo: 'home' },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      preloadingStrategy: PreloadAllModules,
      onSameUrlNavigation: 'reload', // 🔥 KEY
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
