import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';

const NotFoundPage = () => {
  return (
    <>
      <SeoHead
        title="Page Not Found | HELP AND HAPPINESS"
        description="The requested page could not be found."
        noIndex
      />
      <div className="container-shell py-28 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-500">404</p>
        <h1 className="mt-2 text-4xl font-extrabold text-navy-900">Page Not Found</h1>
        <p className="mx-auto mt-3 max-w-md text-slate-600">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link to="/" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </>
  );
};

export default NotFoundPage;
