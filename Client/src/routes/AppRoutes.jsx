import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from '../components/ProtectedRoute';
import AdminGuard from '../components/admin/AdminGuard';
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import Profile from '../pages/profile/Profile';
import MealDetail from '../pages/MealDetail/MealDetail';
import IngredientForm from '../pages/food/IngredientForm';
import IngredientDetail from '../pages/food/IngredientDetail';
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminUsers from '../pages/admin/AdminUsers';
import AdminIngredientTags from '../pages/admin/AdminIngredientTags';
import AdminIngredients from '../pages/admin/AdminIngredients';
import AdminRecipeTags from '../pages/admin/AdminRecipeTags';
import AdminRecipes from '../pages/admin/AdminRecipes';
import AdminPlans from '../pages/admin/AdminPlans';
import AdminTransactions from '../pages/admin/AdminTransactions';
import AdminFeedbacks from '../pages/admin/AdminFeedbacks';
import SurveyPage from '../pages/survey/SurveyPage';
import RecipeForm from '../pages/food/RecipeForm';
import SubscriptionPlans from '../pages/subscription/SubscriptionPlans';
import Payment from '../pages/subscription/Payment';
import PaymentSuccess from '../pages/subscription/PaymentSuccess';
import PaymentCancel from '../pages/subscription/PaymentCancel';

import HealthReport from '../pages/meal-plan/HealthReport';
import MealPlanPreview from '../pages/meal-plan/MealPlanPreview';
import MealPlanPage from '../pages/meal-plan/MealPlanPage';

// ── 2 trang chính mới ──
import DiscoverPage from '../pages/DiscoverPage/DiscoverPage';
import JournalPage from '../pages/JournalPage/JournalPage';
import Favorites from '../pages/food/Favorites';
import IngredientDetection from '../pages/ingredient-detection/IngredientDetection';
import LandingPage from '../pages/landing/LandingPage';

function HomeRedirect() {
  const location = useLocation();
  return <Navigate to={{ pathname: '/app', search: location.search }} replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* ── Public landing page (indexed by search engines) ── */}
      <Route path="/" element={<LandingPage />} />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>

      {/* ═══════════════════════════════════════════════
          MAIN APP - Protected routes với MainLayout
          ═══════════════════════════════════════════════ */}
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        {/* ── TRANG MẶC ĐỊNH: Discover (Tổng quan + Khám phá + Kế hoạch) ── */}
        <Route path="/app" element={<DiscoverPage />} />
        <Route path="/home" element={<HomeRedirect />} />

        {/* Redirects từ routes cũ → đúng tab */}
        <Route path="/dashboard" element={<Navigate to="/app?tab=overview" replace />} />
        <Route path="/meal-suggestions" element={<Navigate to="/app?tab=discover" replace />} />
        <Route path="/meal-suggestion" element={<Navigate to="/app?tab=plan" replace />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/ingredient-detection" element={<IngredientDetection />} />

        {/* ── TRANG 2: Journal (Nhật ký + Tra cứu nguyên liệu) ── */}
        <Route path="/journal" element={<JournalPage />} />

        {/* Redirects từ routes cũ → đúng tab */}
        <Route path="/nutrition" element={<Navigate to="/journal?tab=diary" replace />} />
        <Route path="/ingredients" element={<Navigate to="/journal?tab=lookup" replace />} />

        {/* ── Trang phụ trợ giữ nguyên ── */}
        <Route path="/subscription" element={<SubscriptionPlans />} />
        <Route path="/subscription/payment" element={<Payment />} />
        <Route path="/payment/success" element={<PaymentSuccess />} />
        <Route path="/payment/cancel" element={<PaymentCancel />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/recipe/:id" element={<MealDetail />} />

        {/* Ingredient & Recipe forms (admin/power user) */}
        <Route path="/ingredients/new" element={<IngredientForm />} />
        <Route path="/ingredients/:id" element={<IngredientDetail />} />
        <Route path="/ingredients/:id/edit" element={<IngredientForm />} />
        <Route path="/recipes/new" element={<RecipeForm />} />
        <Route path="/recipes/:id/edit" element={<RecipeForm />} />
      </Route>

      {/* ── Protected routes without MainLayout (no sidebar) ── */}
      <Route
        path="/health-survey"
        element={
          <ProtectedRoute>
            <SurveyPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/meal-plan/report"
        element={
          <ProtectedRoute>
            <HealthReport />
          </ProtectedRoute>
        }
      />
      <Route
        path="/meal-plan/preview"
        element={
          <ProtectedRoute>
            <MealPlanPreview />
          </ProtectedRoute>
        }
      />
      <Route
        path="/meal-plan"
        element={
          <ProtectedRoute>
            <MealPlanPage />
          </ProtectedRoute>
        }
      />

      {/* ── Admin routes ── */}
      <Route
        path="/admin"
        element={
          <AdminGuard>
            <AdminLayout />
          </AdminGuard>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="transactions" element={<AdminTransactions />} />
        <Route path="ingredient-tags" element={<AdminIngredientTags />} />
        <Route path="ingredients" element={<AdminIngredients />} />
        <Route path="recipe-tags" element={<AdminRecipeTags />} />
        <Route path="recipes" element={<AdminRecipes />} />
        <Route path="categories" element={<Navigate to="/admin/recipes" replace />} />
        <Route path="plans" element={<AdminPlans />} />
        <Route path="feedbacks" element={<AdminFeedbacks />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
