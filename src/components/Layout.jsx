import { useEffect } from 'react';
import styled from 'styled-components';
import Navbar from '../pages/Navbar';
import Footer from '../pages/Footer';

function Layout({ children }) {

  useEffect(() => {
    document.title = "Jardinería y Más | Tienda Online";
   
    // Función para actualizar meta tags
    const updateMetaTag = (name, content, attribute = 'name') => {
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);

      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    // Meta tags básicos
    updateMetaTag('description', 'Disfruta de las mejores flores y productos de jardinería. Decoraciones para eventos y espacios personalizados');
    updateMetaTag('keywords', 'flores, macetas, decoración, eventos');
    updateMetaTag('author', '@webmaster');
    updateMetaTag('robots', 'index, follow');

    // Open Graph
    updateMetaTag('og:title', 'Tienda Online de Flores', 'property');
    updateMetaTag('og:description', 'Disfruta de las mejores flores', 'property');
    updateMetaTag('og:type', 'website', 'property');
    updateMetaTag('og:image', window.location.origin + '/logo.jpg', 'property');
    updateMetaTag('og:url', window.location.origin, 'property');
    updateMetaTag('og:site_name', 'Tienda Online de Flores', 'property');
    
    // Twitter Card
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', 'Tienda Online de Flores');
    updateMetaTag('twitter:description', 'Disfruta de las mejores flores');
    updateMetaTag('twitter:image', window.location.origin + '/logo.jpg');

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.origin;

  }, []);

  return (
    <LayoutContainer>
      <Header>
        <Navbar />
      </Header>
      
      <Main>
        {children}
      </Main>
      
      <FooterWrapper>
        <Footer />
      </FooterWrapper>
    </LayoutContainer>
  );
}

export default Layout;

// Styled Components
const LayoutContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Header = styled.header`
  width: 100%;
  background-color: transparent;
  z-index: 100;
`;

const Main = styled.main`
  flex: 1;
  width: 100%;
  padding: 0;
`;

const FooterWrapper = styled.footer`
  width: 100%;
  background-color: #f8f9fa;
  border-top: 1px solid #dee2e6;
  margin-top: auto;
`;