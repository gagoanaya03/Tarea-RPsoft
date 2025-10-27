import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../features/auth/hooks/useAuth';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { isAuthenticated, user, logout, logoutLoading } = useAuth();
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        setIsVisible(false);
      } else {
        // Scrolling up
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav 
      className="fixed top-0 left-0 right-0 z-50 w-full shadow-2xl transition-transform duration-300 ease-in-out"
      style={{
        background: 'linear-gradient(135deg, #125C7C 0%, #071939 100%)',
        transform: isVisible ? 'translateY(0)' : 'translateY(-100%)'
      }}
    >
      {/* Contenedor interno centrado con max-width */}
      <div className="max-w-7xl mx-auto px-8 lg:px-10">
        <div className="flex justify-between items-center h-16">
          {/* Logo profesional y nombre del sistema */}
          <Link to="/" className="flex items-center gap-3 group">
            {/* Logo moderno con diseño geométrico - Tamaño normalizado */}
            <div className="relative w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-lg border border-white/20 group-hover:bg-white/20 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-transparent rounded-xl"></div>
              <svg className="w-6 h-6 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-white tracking-tight group-hover:text-cyan-100 transition-colors duration-300">
              Sistema
            </span>
          </Link>

          {/* Navegación: Usuario | Cerrar Sesión */}
          <div className="flex items-center gap-4">
            {isAuthenticated && (
              <>
                {/* Usuario con diseño premium - Avatar normalizado */}
                <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                  <div 
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg border-2 border-white/30"
                    style={{
                      background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)'
                    }}
                  >
                    {(user?.name || user?.email || 'U').charAt(0).toUpperCase()}
                  </div>
                  <span className="text-white font-semibold text-sm">
                    {user?.name || user?.email || 'Usuario'}
                  </span>
                </div>
                
                {/* Botón Cerrar Sesión - Icono normalizado */}
                <button
                  onClick={handleLogout}
                  disabled={logoutLoading}
                  className="btn-outline flex items-center gap-2"
                >
                  {logoutLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      <span>Cerrando...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      <span>Cerrar Sesión</span>
                    </>
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;