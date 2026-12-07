import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';

const PublicLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-white text-navy-900">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default PublicLayout;
