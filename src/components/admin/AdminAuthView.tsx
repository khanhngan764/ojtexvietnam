import { FormEvent, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, KeyRound, ShieldCheck } from 'lucide-react';
import {
  fetchAdminAuthStatus,
  loginAdmin,
  setupInitialAdmin,
} from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export function AdminAuthView() {
  const { setSession } = useAuth();
  const [setupRequired, setSetupRequired] = useState<boolean | null>(null);
  const [envManaged, setEnvManaged] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    fetchAdminAuthStatus()
      .then((res) => {
        if (!active) return;
        setSetupRequired(res.setupRequired);
        setEnvManaged(res.envManaged);
      })
      .catch(() => {
        if (!active) return;
        setSetupRequired(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (setupRequired) {
      if (password.trim().length < 8) {
        setError('Mật khẩu quản trị phải có tối thiểu 8 ký tự.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Mật khẩu xác nhận không khớp.');
        return;
      }
      setIsSubmitting(true);
      try {
        const session = await setupInitialAdmin(password.trim());
        setSession(session.token, session.expiresAt);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Không thể thiết lập mật khẩu.');
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (!password.trim()) {
      setError('Vui lòng nhập mật khẩu quản trị.');
      return;
    }

    setIsSubmitting(true);
    try {
      const session = await loginAdmin(password.trim());
      setSession(session.token, session.expiresAt);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đăng nhập không thành công.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 px-4 sm:px-6">
      <div className="max-w-md w-full mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Quay lại trang công khai Ojitex Việt Nam</span>
        </Link>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-[#0F172A] text-white flex items-center justify-center shrink-0">
              {setupRequired ? (
                <ShieldCheck className="w-5 h-5" />
              ) : (
                <KeyRound className="w-5 h-5" />
              )}
            </div>
            <div>
              <p className="text-xs font-semibold text-[#274E91]">Ojitex CMS</p>
              <h1 className="font-display text-xl font-bold text-slate-900">
                {setupRequired === null
                  ? 'Đang kiểm tra trạng thái...'
                  : setupRequired
                    ? 'Thiết lập mật khẩu quản trị lần đầu'
                    : 'Đăng nhập cổng quản trị'}
              </h1>
            </div>
          </div>

          {setupRequired === null ? (
            <div className="space-y-3 py-4">
              <div className="h-10 bg-slate-100 rounded-lg animate-pulse" />
              <div className="h-10 bg-slate-100 rounded-lg animate-pulse" />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                {setupRequired
                  ? 'Hệ thống chưa có mật khẩu quản trị. Hãy tạo mật khẩu lần đầu (tối thiểu 8 ký tự) để bảo vệ dữ liệu sản phẩm, tin tức và hồ sơ báo giá.'
                  : envManaged
                    ? 'Nhập mật khẩu quản trị đã cấu hình trong biến môi trường máy chủ để truy cập bảng điều khiển.'
                    : 'Nhập mật khẩu quản trị viên đã thiết lập để quản lý danh mục sản phẩm, bài viết và yêu cầu báo giá.'}
              </p>

              {error && (
                <div
                  role="alert"
                  className="p-3 rounded-lg border border-rose-200 bg-rose-50 text-xs sm:text-sm text-rose-700"
                >
                  {error}
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  {setupRequired ? 'Mật khẩu quản trị mới' : 'Mật khẩu quản trị'}
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete={setupRequired ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
                />
              </div>

              {setupRequired && (
                <div>
                  <label
                    htmlFor="admin-password-confirm"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Xác nhận mật khẩu
                  </label>
                  <input
                    id="admin-password-confirm"
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#274E91]"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#274E91] hover:bg-[#1E3D73] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
              >
                {isSubmitting
                  ? 'Đang xác thực...'
                  : setupRequired
                    ? 'Lưu mật khẩu & Vào quản trị'
                    : 'Đăng nhập quản trị'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
