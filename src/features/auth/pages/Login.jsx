import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../services/authService';
import { useAuth } from '../hooks/useAuth';
import Alert from '../../../components/Alert';
import { useAsyncOperation, OPERATION_DELAYS } from '../../../hooks/useAsyncOperation';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // Usar el hook personalizado para manejar el login con delay
  const loginOperation = useAsyncOperation(OPERATION_DELAYS.LOGIN);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    loginOperation.reset(); // Limpiar error al escribir
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    loginOperation.reset(); // Limpiar errores previos

    try {
      // Consumo directo de la API sin delays artificiales
      const response = await loginUser(formData);

      // Validar que la respuesta contenga el token
      if (!response.token) {
        throw new Error('No se recibió el token de autenticación');
      }

      // Guardar token y datos inmediatamente en el contexto
      const userData = response.user || { email: formData.email };
      login(response.token, userData);

      // Redirigir al perfil inmediatamente
      navigate('/profile');
    } catch (err) {
      loginOperation.setError(err.message || 'Error al iniciar sesión');
      console.error('Error en login:', err);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center px-4 pt-32 pb-12"
      style={{
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
      }}
    >
      {/* Tarjeta central con sombra dramática */}
      <div className="bg-white rounded-2xl p-10 w-full max-w-xl shadow-2xl border border-gray-100 scale-in">
        {/* Logo/Icono principal grande y centrado */}
        <div className="text-center mb-10">
          <div 
            className="w-20 h-20 mx-auto mb-6 rounded-2xl flex items-center justify-center shadow-2xl relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #125C7C 0%, #071939 100%)'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-transparent"></div>
            <svg className="w-10 h-10 text-white relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-2" style={{ color: '#1a1a1a' }}>
            Iniciar Sesión
          </h1>
          <p className="text-sm font-medium" style={{ color: '#4b5563' }}>
            Ingrese sus credenciales para acceder al sistema
          </p>
        </div>

        {/* Formulario con espaciado generoso */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email con icono dentro */}
          <div>
            <label htmlFor="email" className="input-label">
              Correo Electrónico
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field pl-12"
                placeholder="correo@ejemplo.com"
                required
              />
            </div>
          </div>

          {/* Password con icono dentro */}
          <div>
            <label htmlFor="password" className="input-label">
              Contraseña
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <input
                id="password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input-field pl-12"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {/* Mensaje de error */}
          {loginOperation.error && (
            <Alert 
              type="error" 
              message={loginOperation.error}
            />
          )}

          {/* Submit Button con degradado principal */}
          <button
            type="submit"
            disabled={loginOperation.loading}
            className="btn-primary w-full flex items-center justify-center gap-2 mt-8"
          >
            {loginOperation.loading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                <span>Iniciando sesión...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                </svg>
                <span>Iniciar Sesión</span>
              </>
            )}
          </button>
        </form>

        {/* Footer con separador sutil */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-center text-xs font-medium" style={{ color: '#6b7280' }}>
            Acceso exclusivo para usuarios autorizados
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;