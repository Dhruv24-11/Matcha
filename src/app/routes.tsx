import { createBrowserRouter } from 'react-router';
import LandingPage from './pages/landing-page';
import Dashboard from './pages/dashboard';
import CreatorFeed from './pages/creator-feed';
import Matches from './pages/matches';
import Onboarding from './pages/onboarding';
import Auth from './pages/auth';
import BrandCampaigns from './pages/brand-campaigns';
import BrandMatches from './pages/brand-matches';
import CreatorDashboard from './pages/creator-dashboard';
import BrandChat from './pages/brand-chat';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: LandingPage,
  },
  {
    path: '/auth',
    Component: Auth,
  },
  {
    path: '/dashboard',
    Component: Dashboard,
  },
  {
    path: '/brand-campaigns',
    Component: BrandCampaigns,
  },
  {
    path: '/brand-matches',
    Component: BrandMatches,
  },
  {
    path: '/brand-chat',
    Component: BrandChat,
  },
  {
    path: '/creator',
    Component: CreatorFeed,
  },
  {
    path: '/creator-dashboard',
    Component: CreatorDashboard,
  },
  {
    path: '/matches',
    Component: Matches,
  },
  {
    path: '/onboarding',
    Component: Onboarding,
  },
]);