import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { useResendCountdown } from '../../hooks/useResendCountdown';
import useSEO from '../../hooks/useSEO';
import { AUTH_PAGE_META } from '../../seo/landingContent';

export default function Login() {
  const [form, setForm] = useState({ emailOrUsername: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [pendingEmail, setPendingEmail] = useState('');

  const { login, verifyOtp, googleLogin, resendLoginOtp } = useAuth();
  const { remaining, start: startResendCooldown, canResend } = useResendCountdown(60);
  const [resending, setResending] = useState(false);
  const [resendNotice, setResendNotice] = useState('');
  const navigate = useNavigate();
  useSEO(AUTH_PAGE_META.login);

  const googleBtnContainerRef = useRef(null);
  const [googleBtnWidth, setGoogleBtnWidth] = useState(380);

  useEffect(() => {
    const updateWidth = () => {
      if (googleBtnContainerRef.current) {
        const measured = Math.floor(googleBtnContainerRef.current.offsetWidth);
        if (measured > 0) {
          setGoogleBtnWidth(Math.min(400, Math.max(200, measured)));
        }
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);
  // Load remembered credentials on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('smartmeal_remember_login');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.emailOrUsername) {
          setForm((prev) => ({ ...prev, emailOrUsername: parsed.emailOrUsername }));
          setRememberMe(true);
        }
      }
    } catch {}
  }, []);

  const handleRememberMeSave = () => {
    try {
      if (rememberMe) {
        localStorage.setItem(
          'smartmeal_remember_login',
          JSON.stringify({ emailOrUsername: form.emailOrUsername })
        );
      } else {
        localStorage.removeItem('smartmeal_remember_login');
      }
    } catch {}
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const result = await login({ emailOrUsername: form.emailOrUsername, password: form.password });
      handleRememberMeSave();

      if (result.requiresOtp) {
        setPendingEmail(result.email);
        setOtpStep(true);
        startResendCooldown();
      } else if (result.role === 'Admin') {
        navigate('/admin');
      } else {
        navigate('/app');
      }
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || !err.response) {
        setError('Không thể kết nối với máy chủ. Vui lòng thử lại sau.');
      } else if (
        err.response?.status === 401 ||
        err.response?.data?.message?.includes('Invalid') ||
        err.response?.data?.message?.includes('không chính xác')
      ) {
        setError('Tài khoản hoặc mật khẩu không chính xác');
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Tài khoản hoặc mật khẩu không chính xác');
      }
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const result = await verifyOtp(pendingEmail, otpCode);
      handleRememberMeSave();

      if (result.role === 'Admin') {
        navigate('/admin');
      } else {
        navigate('/app');
      }
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || !err.response) {
        setError('Không thể kết nối với máy chủ. Vui lòng thử lại sau.');
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Xác thực OTP thất bại');
      }
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setError('');
    try {
      const result = await googleLogin(credentialResponse.credential);
      if (result.role === 'Admin') {
        navigate('/admin');
      } else {
        navigate('/app');
      }
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || !err.response) {
        setError('Không thể kết nối với máy chủ. Vui lòng thử lại sau.');
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Đăng nhập Google thất bại');
      }
    }
  };

  const handleResendOtp = async () => {
    if (!canResend || resending) return;
    setError('');
    setResendNotice('');
    setResending(true);
    try {
      await resendLoginOtp(pendingEmail);
      startResendCooldown();
      setResendNotice('Đã gửi lại mã OTP. Vui lòng kiểm tra email.');
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.code === 'ERR_NETWORK' || !err.response) {
        setError('Không thể kết nối với máy chủ. Vui lòng thử lại sau.');
      } else {
        setError('Gửi lại mã OTP thất bại. Vui lòng thử lại.');
      }
    } finally {
      setResending(false);
    }
  };

  if (otpStep) {
    return (
      <div className="auth-card-modern">
        <h1>Xác thực OTP</h1>
        <p className="auth-subtitle">Nhập mã đã gửi đến <strong>{pendingEmail}</strong></p>
        <form onSubmit={handleOtpSubmit}>
          <div className="form-group">
            <label>Mã OTP</label>
            <input
              type="text"
              placeholder="Nhập mã 6 chữ số"
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value)}
              required
              maxLength={6}
              autoFocus
            />
          </div>
          {error && <p className="auth-error">{error}</p>}
          {resendNotice && <p className="auth-success" role="status">{resendNotice}</p>}
          <button type="submit" className="btn-submit">Xác thực</button>
          <div className="otp-resend-row">
            <button
              type="button"
              className="btn-link"
              onClick={handleResendOtp}
              disabled={!canResend || resending}
            >
              {resending
                ? 'Đang gửi...'
                : canResend
                  ? 'Gửi lại mã OTP'
                  : `Gửi lại mã sau ${remaining}s`}
            </button>
          </div>
        </form>
        <p className="auth-footer-text">
          <button className="btn-link" onClick={() => { setOtpStep(false); setOtpCode(''); setError(''); }}>
            Quay lại đăng nhập
          </button>
        </p>
      </div>
    );
  }

  return (
    <div className="auth-card-modern">
      <h1>Chào mừng trở lại</h1>
      <p className="auth-subtitle">Đăng nhập để tiếp tục với SmartMeal</p>
      <form onSubmit={handleSubmit}>
        {/* Email / Username */}
        <div className="form-group">
          <label>Email hoặc tên đăng nhập</label>
          <input
            type="text"
            placeholder="you@example.com hoặc tên đăng nhập"
            value={form.emailOrUsername}
            onChange={(e) => setForm({ ...form, emailOrUsername: e.target.value })}
            required
          />
        </div>

        {/* Password with Toggle Visibility */}
        <div className="form-group">
          <label>Mật khẩu</label>
          <div className="password-input-wrap">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Nhập mật khẩu"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <button
              type="button"
              className="password-toggle-btn"
              onClick={() => setShowPassword(!showPassword)}
              title={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
              aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
            >
              {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          </div>
        </div>

        {/* Remember Me & Forgot Password Options Row */}
        <div className="login-options-row">
          <label className="remember-me-label">
            <input
              type="checkbox"
              className="remember-me-checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Ghi nhớ đăng nhập</span>
          </label>

          <Link
            to="/forgot-password"
            className="forgot-password-btn"
          >
            Quên mật khẩu?
          </Link>
        </div>

        {error && <p className="auth-error">{error}</p>}
        <button type="submit" className="btn-submit">Đăng nhập</button>
      </form>

      <div className="divider">hoặc tiếp tục với</div>
      <div className="google-login-wrapper" ref={googleBtnContainerRef}>
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => setError('Đăng nhập Google thất bại')}
          shape="rectangular"
          text="signin_with"
          theme="outline"
          size="large"
          width={googleBtnWidth}
        />
      </div>
      <p className="auth-footer-text">
        Chưa có tài khoản? <Link to="/register">Tạo ngay</Link>
      </p>
    </div>
  );
}
