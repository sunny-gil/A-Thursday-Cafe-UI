import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { popularComponent } from './pages/popular/popular';
import { aboutComponent } from './pages/about/about';
import { ProductsComponent } from './pages/products/products';
import { contactComponent } from './pages/contact/contact';
import { profileComponent } from './pages/profile/profile';
import { SourceComponent } from './pages/source/source';
import { CartComponent } from './pages/cart/cart';
import { PreloadAllModules } from '@angular/router';

export const routes: Routes = [
  // ✅ DEFAULT PAGE = DASHBOARD
  { path: '', component: DashboardComponent },

  // ✅ AUTH (sirf jab chahiye)
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // ✅ DASHBOARD & PUBLIC PAGES
  { path: 'dashboard', component: DashboardComponent },
  { path: 'popular', component: popularComponent },
  { path: 'about', component: aboutComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'source', component: SourceComponent },
  { path: 'cart', component: CartComponent },
  { path: 'contact', component: contactComponent },
  {path: 'blog', loadComponent: () => import('./pages/blog/blog').then(m => m.BlogComponent)},

  // ✅ PROFILE (login required)
  { path: 'profile', component: profileComponent },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      preloadingStrategy: PreloadAllModules,
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
