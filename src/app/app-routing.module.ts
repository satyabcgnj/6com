import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { BodyComponent } from './body/body.component';

const routes: Routes = [
  {
    path: '',
    component: BodyComponent,
    children: [
      { path: '', loadChildren: () => import('./pages/home/home.module').then(m => m.HomeModule) },
      { path: 'blogs', loadChildren: () => import('./pages/blogs/blogs.module').then(m => m.BlogsModule) },
      { path: 'blog-details/:blog-name', loadChildren: () => import('./pages/blog-details/blog-details.module').then(m => m.BlogDetailsModule) },
      { path: 'contact-us', loadChildren: () => import('./pages/contactus/contactus.module').then(m => m.ContactusModule) },
      { path: 'about-us', loadChildren: () => import('./pages/aboutus/aboutus.module').then(m => m.AboutusModule) },
      { path: 'careers', loadChildren: () => import('./pages/careers/careers.module').then(m => m.CareersModule) },

      { path: 'services/digital-engineering/product-platform-engineering', loadChildren: () => import('./pages/services/digital/product/product.module').then(m => m.ProductModule) },
      { path: 'services/digital-engineering/application-modernizationg', loadChildren: () => import('./pages/services/digital/application/application.module').then(m => m.ApplicationModule) },
      { path: 'services/digital-engineering/cloud-infrastructure', loadChildren: () => import('./pages/services/digital/colud/colud.module').then(m => m.ColudModule) },
      { path: 'services/digital-engineering/mvp-development', loadChildren: () => import('./pages/services/digital/mvp/mvp.module').then(m => m.MvpModule) },
      
      { path: 'services/enterprise-automation/workflow-automation', loadChildren: () => import('./pages/services/enterprise/workflow/workflow.module').then(m => m.WorkflowModule) },
      { path: 'services/enterprise-automation/lead-automation', loadChildren: () => import('./pages/services/enterprise/lead/lead.module').then(m => m.LeadModule) },
      { path: 'services/enterprise-automation/communication-automation', loadChildren: () => import('./pages/services/enterprise/communication/communication.module').then(m => m.CommunicationModule) },
      { path: 'services/enterprise-automation/hr-onboarding-automation', loadChildren: () => import('./pages/services/enterprise/hr/hr.module').then(m => m.HrModule) },
      
      { path: 'services/user-experience/corporate-brand-strategy', loadChildren: () => import('./pages/services/user/corporate/corporate.module').then(m => m.CorporateModule) },
      { path: 'services/user-experience/user-experience-design', loadChildren: () => import('./pages/services/user/experience/experience.module').then(m => m.ExperienceModule) },
      { path: 'services/user-experience/digital-strategy', loadChildren: () => import('./pages/services/user/digital/digital.module').then(m => m.DigitalModule) },
      
      { path: 'services/staffing-solutions/strategic-it-staffing', loadChildren: () => import('./pages/services/staffing/strategic/strategic.module').then(m => m.StrategicModule) },
      { path: 'services/staffing-solutions/dedicated-it-teams', loadChildren: () => import('./pages/services/staffing/dedicated/dedicated.module').then(m => m.DedicatedModule) },
      { path: 'services/staffing-solutions/agile-workforce-solutions', loadChildren: () => import('./pages/services/staffing/agile/agile.module').then(m => m.AgileModule) },

    ]
  },
]

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'enabled',
  anchorScrolling: 'enabled',
  scrollOffset: [0, 0]
  })],
  exports: [RouterModule]
})

export class AppRoutingModule { }
