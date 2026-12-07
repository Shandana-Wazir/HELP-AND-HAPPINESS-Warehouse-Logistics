import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Copy, Save, UploadCloud } from 'lucide-react';
import api from '../../api/client';
import { useSiteData } from '../../context/SiteDataContext';

const AdminMediaPage = () => {
  const { content, refreshSiteData } = useSiteData();
  const [cloudinaryReady, setCloudinaryReady] = useState(null);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedAsset, setUploadedAsset] = useState(null);
  const [uploadError, setUploadError] = useState('');

  const [homeImages, setHomeImages] = useState({
    heroImage: content.home?.heroImage || '/images/hero-logistics.jpg',
    warehouseImage: content.home?.warehouseImage || '/images/warehouse-interior.jpg',
    whyChooseImage: content.home?.whyChooseImage || '/images/cargo-ship.jpg',
    spotlightImage: content.home?.spotlightImage || '/images/cargo-plane.jpg',
    ctaBannerImage: content.home?.ctaBannerImage || '/images/hero-logistics.jpg',
  });
  const [savingHome, setSavingHome] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    api
      .get('/upload/status')
      .then((res) => setCloudinaryReady(Boolean(res.data?.cloudinaryConfigured)))
      .catch(() => setCloudinaryReady(false));
  }, []);

  useEffect(() => {
    if (content.home) {
      setHomeImages({
        heroImage: content.home.heroImage || '/images/hero-logistics.jpg',
        warehouseImage: content.home.warehouseImage || '/images/warehouse-interior.jpg',
        whyChooseImage: content.home.whyChooseImage || '/images/cargo-ship.jpg',
        spotlightImage: content.home.spotlightImage || '/images/cargo-plane.jpg',
        ctaBannerImage: content.home.ctaBannerImage || '/images/hero-logistics.jpg',
      });
    }
  }, [content.home]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setUploadError('');
    setUploadedAsset(null);

    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('folder', 'help-and-happiness');

      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setUploadedAsset(data.data);
      setFile(null);
    } catch (err) {
      setUploadError(
        err.response?.data?.message || 'Image upload failed. Verify Cloudinary configuration.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSaveHomeImages = async (e) => {
    e.preventDefault();
    setSavingHome(true);
    setSavedNotice('');
    try {
      const updatedHome = {
        ...(content.home || {}),
        ...homeImages,
      };
      await api.put('/content/home', { data: updatedHome });
      await refreshSiteData();
      setSavedNotice('Homepage image URLs updated in MongoDB.');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save homepage image URLs');
    } finally {
      setSavingHome(false);
    }
  };

  const copyUrl = (url) => {
    navigator.clipboard?.writeText(url);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-extrabold text-navy-900">Images &amp; Cloudinary Uploads</h2>
        <p className="text-sm text-slate-600">
          Upload optimized warehouse, cargo, or authorized partner logo assets to Cloudinary and
          assign image URLs across the website.
        </p>
      </div>

      {/* Cloudinary Upload Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-navy-900">Upload New Image</h3>
          {cloudinaryReady === false && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
              <AlertTriangle className="h-3.5 w-3.5" />
              Cloudinary keys missing in backend/.env
            </span>
          )}
          {cloudinaryReady === true && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Cloudinary Connected
            </span>
          )}
        </div>

        <form onSubmit={handleUpload} className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="input-field flex-1"
          />
          <button
            type="submit"
            disabled={!file || uploading}
            className="btn-primary shrink-0 disabled:opacity-60"
          >
            <UploadCloud className="h-4 w-4" />
            {uploading ? 'Uploading...' : 'Upload to Cloudinary'}
          </button>
        </form>

        {uploadError && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">
            {uploadError}
          </p>
        )}

        {uploadedAsset && (
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="text-xs font-bold text-emerald-900">Upload Successful</p>
            <div className="mt-2 flex items-center gap-2">
              <input readOnly value={uploadedAsset.url} className="input-field py-2 text-xs" />
              <button
                type="button"
                onClick={() => copyUrl(uploadedAsset.url)}
                className="btn-secondary-light shrink-0 py-2 text-xs"
              >
                <Copy className="h-3.5 w-3.5" />
                Copy
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Assign Homepage Images */}
      <form
        onSubmit={handleSaveHomeImages}
        className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <h3 className="text-lg font-bold text-navy-900">Homepage Image Assignments</h3>

        {savedNotice && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {savedNotice}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            { key: 'heroImage', label: 'Hero Banner Image URL' },
            { key: 'warehouseImage', label: 'Warehouse Interior Image URL' },
            { key: 'whyChooseImage', label: 'Why Choose Us Port Ship Image URL' },
            { key: 'spotlightImage', label: 'Warehouse Spotlight Cargo Plane Image URL' },
            { key: 'ctaBannerImage', label: 'Pre-Footer CTA Banner Image URL' },
          ].map((field) => (
            <div key={field.key}>
              <label className="mb-1 block text-xs font-bold text-navy-900">{field.label}</label>
              <input
                value={homeImages[field.key]}
                onChange={(e) => setHomeImages({ ...homeImages, [field.key]: e.target.value })}
                className="input-field"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end border-t border-slate-200 pt-4">
          <button type="submit" disabled={savingHome} className="btn-primary py-2.5 text-xs">
            <Save className="h-4 w-4" />
            {savingHome ? 'Saving...' : 'Save Image Assignments'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminMediaPage;
