import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api from '../api/client';
import {
  FALLBACK_CASE_STUDIES,
  FALLBACK_CONTENT,
  FALLBACK_SERVICES,
} from '../utils/defaultSiteData';

const SiteDataContext = createContext(null);

export const SiteDataProvider = ({ children }) => {
  const [content, setContent] = useState(FALLBACK_CONTENT);
  const [services, setServices] = useState(FALLBACK_SERVICES);
  const [caseStudies, setCaseStudies] = useState(FALLBACK_CASE_STUDIES);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiConnected, setApiConnected] = useState(false);

  const refreshSiteData = useCallback(async () => {
    try {
      const [contentRes, servicesRes, casesRes, clientsRes] = await Promise.all([
        api.get('/content'),
        api.get('/services'),
        api.get('/case-studies'),
        api.get('/clients'),
      ]);

      if (contentRes.data?.data && Object.keys(contentRes.data.data).length > 0) {
        setContent((prev) => ({
          ...prev,
          ...contentRes.data.data,
        }));
      }

      if (Array.isArray(servicesRes.data?.data) && servicesRes.data.data.length > 0) {
        setServices(servicesRes.data.data);
      }

      if (Array.isArray(casesRes.data?.data)) {
        setCaseStudies(casesRes.data.data);
      }

      if (Array.isArray(clientsRes.data?.data)) {
        setClients(clientsRes.data.data);
      }

      setApiConnected(true);
    } catch {
      setApiConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteDataContext.Provider
      value={{
        content,
        services,
        caseStudies,
        clients,
        loading,
        apiConnected,
        refreshSiteData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export const useSiteData = () => {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used within SiteDataProvider');
  }
  return ctx;
};
