import { useProfile } from '../hooks/useProfile';
import { useAuth } from '../../auth/hooks/useAuth';
import LoadingSpinner from '../../../components/LoadingSpinner';

const Profile = () => {
  const { profile, loading, error } = useProfile();
  const { logout } = useAuth();

  if (loading) {
    return <LoadingSpinner fullScreen variant="primary" message="Cargando información del sistema..." size="lg" />;
  }

  if (error) {
    const isAuthError = error.includes('401') || error.includes('expirado') || error.includes('inválido');
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-pink-900 to-purple-900 flex items-center justify-center px-4">
        {/* Efectos de fondo */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-red-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 max-w-md w-full text-center shadow-2xl border border-white/20">
          <div className="w-20 h-20 bg-gradient-to-br from-red-500 to-pink-600 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-lg">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isAuthError ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              )}
            </svg>
          </div>
          
          <h2 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">
            {isAuthError ? 'Sesión Expirada' : 'Error al cargar perfil'}
          </h2>
          
          <p className="text-red-100 mb-6 text-lg">
            {isAuthError 
              ? 'Tu sesión ha expirado. Por favor, inicia sesión nuevamente.'
              : error
            }
          </p>
          
          <div className="space-y-3">
            <button 
              onClick={logout} 
              className="w-full bg-gradient-to-r from-red-500 to-pink-600 text-white py-3 px-4 rounded-xl font-semibold shadow-lg hover:from-red-600 hover:to-pink-700 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              {isAuthError ? 'Ir al Login' : 'Volver al Inicio'}
            </button>
            
            {!isAuthError && (
              <button 
                onClick={() => globalThis.location.reload()} 
                className="w-full bg-white/20 backdrop-blur-sm text-white py-3 px-4 rounded-xl font-semibold border border-white/30 hover:bg-white/30 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Reintentar
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 pt-24 pb-12">
      {/* Contenedor principal con max-width */}
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header con saludo personalizado */}
        <div className="mb-10 fade-in">
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#1a1a1a' }}>
            Bienvenido, {profile?.name || 'Usuario'} 
          </h1>
          <p className="text-base font-medium" style={{ color: '#4b5563' }}>
            Aquí está tu información del sistema
          </p>
        </div>

        {/* Grid de contenedores con espaciado uniforme */}
        <div className="space-y-6">
          
          {/* Información Personal - Sin icono, solo título */}
          <div className="card fade-in shadow-xl">
            <h2 className="text-2xl font-bold mb-8 text-left" style={{ color: '#1a1a1a' }}>
              Información Personal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="text-sm font-bold mb-3" style={{ color: '#1f2937' }}>
                  Nombre Completo
                </p>
                <p className="text-base font-semibold" style={{ color: '#1a1a1a' }}>
                  {profile?.name || 'No especificado'}
                </p>
              </div>
              <div>
                <p className="text-sm font-bold mb-3" style={{ color: '#1f2937' }}>
                  Correo Electrónico
                </p>
                <p className="text-base font-semibold break-words" style={{ color: '#1a1a1a' }}>
                  {profile?.email}
                </p>
              </div>
              <div>
                <p className="text-sm font-bold mb-3" style={{ color: '#1f2937' }}>
                  Teléfono
                </p>
                <p className="text-base font-semibold" style={{ color: '#1a1a1a' }}>
                  {profile?.phone || 'No registrado'}
                </p>
              </div>
            </div>
          </div>

          {/* Información de Cuenta - Sin icono, solo título */}
          <div className="card fade-in shadow-xl">
            <h2 className="text-2xl font-bold mb-8 text-left" style={{ color: '#1a1a1a' }}>
              Información de Cuenta
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="text-sm font-bold mb-3" style={{ color: '#1f2937' }}>
                  ID de Usuario
                </p>
                <div className="flex items-center gap-2">
                  <span 
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold"
                    style={{
                      backgroundColor: '#cffafe',
                      color: '#0e7490'
                    }}
                  >
                    {profile?.id}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-sm font-bold mb-3" style={{ color: '#1f2937' }}>
                  Nombre de Usuario
                </p>
                <p className="text-base font-semibold" style={{ color: '#1a1a1a' }}>
                  @{profile?.user_name}
                </p>
              </div>
              <div>
                <p className="text-sm font-bold mb-3" style={{ color: '#1f2937' }}>
                  Rol del Sistema
                </p>
                <div className="flex items-center gap-2">
                  <span 
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-semibold"
                    style={{
                      backgroundColor: '#cffafe',
                      color: '#0e7490'
                    }}
                  >
                    {profile?.role?.name || 'Usuario'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Información Adicional - Sin icono, solo título */}
          <div className="card fade-in shadow-xl">
            <h2 className="text-2xl font-bold mb-8 text-left" style={{ color: '#1a1a1a' }}>
              Información Adicional
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="text-sm font-bold mb-3" style={{ color: '#1f2937' }}>
                  País
                </p>
                <p className="text-base font-semibold" style={{ color: '#1a1a1a' }}>
                  {profile?.country?.name || 'No especificado'}
                </p>
              </div>
              <div>
                <p className="text-sm font-bold mb-3" style={{ color: '#1f2937' }}>
                  Estado de Cuenta
                </p>
                <div className="flex items-center gap-2">
                  <span 
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold"
                    style={{
                      backgroundColor: '#dcfce7',
                      color: '#166534'
                    }}
                  >
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    Activo
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;