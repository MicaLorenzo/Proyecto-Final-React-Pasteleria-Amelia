import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

function ScrollToTop() {
  const { pathname } = useLocation();
  const tipoNavegacion = useNavigationType();

  useEffect(() => {
    if (tipoNavegacion !== 'POP') {
      window.scrollTo(0, 0);
    }
  }, [pathname, tipoNavegacion]);

  return null;
}

export default ScrollToTop;