import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import useSEO from '../../hooks/useSEO';
import {
  LANDING_TITLE,
  LANDING_DESCRIPTION,
  LANDING_HTML,
  LANDING_JSON_LD,
  OG_IMAGE,
} from '../../seo/landingContent';
import './LandingPage.css';

export default function LandingPage() {
  const { user, loading } = useAuth();

  useSEO({
    title: LANDING_TITLE,
    description: LANDING_DESCRIPTION,
    path: '/',
    image: OG_IMAGE,
    jsonLd: LANDING_JSON_LD,
  });

  // Signed-in users go straight to the app; crawlers (no session) see the landing page.
  if (!loading && user) {
    return <Navigate to="/app" replace />;
  }

  return (
    <div dangerouslySetInnerHTML={{ __html: LANDING_HTML }} />
  );
}
