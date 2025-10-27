/**
 * Componente de spinner de carga reutilizable con diseño premium
 * Incluye degradados, animaciones suaves y efectos visuales modernos
 */
const LoadingSpinner = ({ 
  size = 'md', 
  message = 'Cargando...', 
  fullScreen = false,
  className = '',
  variant = 'primary' // 'primary', 'light', 'dark'
}) => {
  const sizeClasses = {
    sm: 'h-8 w-8 border-2',
    md: 'h-12 w-12 border-3',
    lg: 'h-20 w-20 border-4',
    xl: 'h-28 w-28 border-4'
  };

  const variantClasses = {
    primary: 'border-gray-200 border-t-transparent',
    light: 'border-white/30 border-t-white',
    dark: 'border-gray-300 border-t-gray-800'
  };

  const containerStyle = fullScreen 
    ? {
        background: 'linear-gradient(135deg, rgba(18, 92, 124, 0.95) 0%, rgba(7, 25, 57, 0.95) 100%)'
      }
    : {};

  const containerClasses = fullScreen 
    ? 'fixed inset-0 backdrop-blur-sm flex flex-col items-center justify-center z-50'
    : 'flex flex-col items-center justify-center p-8';

  const textColorClasses = {
    primary: 'text-gray-700',
    light: 'text-white',
    dark: 'text-gray-800'
  };

  return (
    <div 
      className={`${containerClasses} ${className}`}
      style={fullScreen ? containerStyle : {}}
    >
      {/* Contenedor del spinner con efecto de profundidad */}
      <div className="relative scale-in">
        {/* Spinner principal con degradado */}
        <div className="relative">
          <div 
            className={`animate-spin rounded-full ${sizeClasses[size]} ${variantClasses[variant]}`}
            style={variant === 'primary' ? {
              borderTopColor: '#125C7C'
            } : {}}
          ></div>
          {/* Anillo exterior decorativo con pulso */}
          <div 
            className={`absolute inset-0 rounded-full ${variantClasses[variant]} opacity-20 animate-ping`}
            style={variant === 'primary' ? {
              borderTopColor: '#125C7C'
            } : {}}
          ></div>
        </div>
      </div>
      
      {/* Mensaje con animación suave */}
      {message && (
        <div className="mt-8 text-center fade-in">
          <p className={`text-lg font-semibold ${textColorClasses[variant]} mb-4`}>
            {message}
          </p>
          {/* Puntos de carga animados con degradado */}
          <div className="flex justify-center gap-2">
            <span 
              className={`w-2.5 h-2.5 rounded-full animate-bounce shadow-lg`}
              style={variant === 'light' 
                ? { backgroundColor: 'white' }
                : { 
                    background: 'linear-gradient(135deg, #125C7C 0%, #0891b2 100%)',
                    animationDelay: '0ms' 
                  }
              }
            ></span>
            <span 
              className={`w-2.5 h-2.5 rounded-full animate-bounce shadow-lg`}
              style={variant === 'light' 
                ? { backgroundColor: 'white', animationDelay: '150ms' }
                : { 
                    background: 'linear-gradient(135deg, #125C7C 0%, #0891b2 100%)',
                    animationDelay: '150ms' 
                  }
              }
            ></span>
            <span 
              className={`w-2.5 h-2.5 rounded-full animate-bounce shadow-lg`}
              style={variant === 'light' 
                ? { backgroundColor: 'white', animationDelay: '300ms' }
                : { 
                    background: 'linear-gradient(135deg, #125C7C 0%, #0891b2 100%)',
                    animationDelay: '300ms' 
                  }
              }
            ></span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoadingSpinner;
