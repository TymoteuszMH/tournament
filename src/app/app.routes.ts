import { Routes } from '@angular/router';
import { adminBannerResolver, bannerResolver } from './resolvers/banner.resolver';
import { adminPostsResolver, postsResolver } from './resolvers/posts.resolver';
import { adminStatuteResolver, statuteResolver } from './resolvers/statute.resolver';
import { adminPhotosResolver, photosResolver } from './resolvers/photos.resolver';
import { seoResolver } from './resolvers/seo.resolver';
import { postResolver } from './resolvers/post.resolver';
import { adminFAQResolver, faqResolver } from './resolvers/faq.resolver';
import { tournamentsResolver } from './resolvers/tournaments.resolver';
import { adminPartnersResolver, partnersResolver } from './resolvers/partners.resolver';
import { confirmLeaveGuard } from './guards/confirmLeave.guard';
import { teamsNamesResolver } from './resolvers/teams-names.resolver';
import { HomeComponent } from './components/home/home.component';
import { teamsCountResolver } from './resolvers/teams-count-resolver';
import { AuthGuard, redirectUnauthorizedTo, redirectLoggedInTo } from '@angular/fire/auth-guard';
import { adminMatchesResolver, matchesResolver } from './resolvers/matches.resolver';

//nawigacja na stronie - prawie wszystko używa lazy loading, path to droga w url, title to tytuł zakładki, loadComponent ładuje komponent.
export const routes: Routes = [
    {
      path: '',
      title: 'Strona główna',
      resolve: {
        partners: partnersResolver,
        bannerResolver,
        postsResolver,
        seoResolver
      },
      loadComponent: () => HomeComponent
    },
    {
      path: 'regulamin',
      title: 'Regulamin',
      resolve: {
        statute: statuteResolver,
        seoResolver
      },
      loadComponent: () => import('./components/statute/statute.component').then(m => m.StatuteComponent)
    },
    {
      path: 'zapisy',
      title: 'Zapisy',
      resolve:{
        seoResolver
      },
      canDeactivate: [confirmLeaveGuard],
      loadComponent: () => import('./components/registration/registration.component').then(m => m.RegistrationComponent)
    },
    {
      path: 'mecze',
      title: 'Mecze',
      resolve:{
        teamsLength: matchesResolver,
        seoResolver
      },
      loadComponent: () => import('./components/matches/matches').then(m => m.Matches)
    },
    {
      path: 'galeria',
      title: 'Galeria',
      resolve: {
        photos: photosResolver,
        seoResolver
      },
      loadComponent: () => import('./components/galery/galery.component').then(m => m.GaleryComponent)
    },
    {
      path: 'kontakt',
      title: 'Kontakt',
      resolve:{
        seoResolver
      },
      loadComponent: () => import('./components/contact/contact.component').then(m => m.ContactComponent)
    },
    {
      path: 'pytania',
      title: 'Pytania i odpowiedzi',
      resolve:{
        faqs: faqResolver,
        seoResolver
      },
      loadComponent: () => import('./components/faq/faq.component').then(m => m.FaqComponent)
    },
    {
      path: 'post/:id',
      title: 'Post',
      resolve: {
        post: postResolver
      },
      loadComponent: () => import('./components/post/post.component').then(m => m.PostComponent)
    },
    {
      path: 'login',
      title: 'Login',
      canActivate: [AuthGuard],
      data: { authGuardPipe: () => redirectLoggedInTo(['admin/tournaments']) },
      loadComponent: () =>
        import('./components/login/login.component').then(m => m.LoginComponent),
    },
    {
      path: 'admin',
      title: 'Admin Panel',
      canActivate: [AuthGuard],
      data: { authGuardPipe: () => redirectUnauthorizedTo(['login']) },
      loadComponent: () => import('./components/admin/admin.component').then(m => m.AdminComponent),
      loadChildren: () => ([
        {
          path: 'tournaments',
          resolve:{
            tournamentsResolver
          },
          loadComponent: () => import('./components/admin/teams/teams.component').then(m => m.TeamsComponent)
        },
        {
          path: 'posts',
          resolve:{
            adminPostsResolver
          },
          loadComponent: () => import('./components/admin/posts-creator/posts-creator.component').then(m => m.PostsCreatorComponent)
        },
        {
          path: 'settings',
          resolve:{
            tournamentsNames: teamsNamesResolver
          },
          loadComponent: () => import('./components/admin/settings/settings.component').then(m => m.SettingsComponent)
        },
        {
          path: 'statute',
          resolve: {
            statutes: adminStatuteResolver,
          },
          loadComponent: () => import('./components/admin/statute-editor/statute-editor.component').then(m => m.StatuteEditorComponent)
        },
        {
          path: 'partners',
          resolve: {
            adminPartnersResolver,
          },
          loadComponent: () => import('./components/admin/partners/partners.component').then(m => m.PartnersComponent)
        },
        {
          path: 'banners',
          resolve: {
            adminBannerResolver,
          },
          loadComponent: () => import('./components/admin/banners/banners.component').then(m => m.BannersComponent)
        },
        {
          path: 'photos',
          resolve: {
            adminPhotosResolver,
            tournamentsNames: teamsNamesResolver
          },
          loadComponent: () => import('./components/admin/photos/photos.component').then(m => m.PhotosComponent)
        },
        {
          path: 'faq',
          resolve: {
            adminFAQResolver,
          },
          loadComponent: () => import('./components/admin/faq/faq.component').then(m => m.FaqComponent)
        },
        {
          path: 'matches',
          resolve: {
            adminMatchesResolver,
          },
          loadComponent: () => import('./components/admin/matches/matches').then(m => m.Matches)
        },
        {path: '**', redirectTo:'tournaments'}
      ]),
    },
    // {path: 'admin/:path',title: 'Admin Panel', loadComponent: () => import('./components/admin/admin.component').then(m => m.AdminComponent)},
    {path: '**', redirectTo:''}
];
