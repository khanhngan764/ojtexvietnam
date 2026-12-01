import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from 'react';
import {
  FACILITY_BRANCHES,
  LEADERSHIP_TEAM,
  NEWS_ARTICLES,
  PRODUCTS,
  type FacilityBranch,
  type NewsArticle,
  type ProductItem,
  type TeamMember,
} from '../data/ojitextData';
import { fetchPublicOverview } from '../services/api';

interface SiteDataContextValue {
  products: ProductItem[];
  news: NewsArticle[];
  team: TeamMember[];
  branches: FacilityBranch[];
  isLoading: boolean;
  refreshSiteData: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | undefined>(undefined);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<ProductItem[]>(PRODUCTS);
  const [news, setNews] = useState<NewsArticle[]>(NEWS_ARTICLES);
  const [team, setTeam] = useState<TeamMember[]>(LEADERSHIP_TEAM);
  const [branches, setBranches] = useState<FacilityBranch[]>(FACILITY_BRANCHES);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const refreshSiteData = useCallback(async () => {
    try {
      const data = await fetchPublicOverview();
      if (Array.isArray(data.products)) setProducts(data.products);
      if (Array.isArray(data.news)) setNews(data.news);
      if (Array.isArray(data.team)) setTeam(data.team);
      if (Array.isArray(data.branches)) setBranches(data.branches);
    } catch {
      // Keep initial dataset if backend is restarting
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteDataContext.Provider
      value={{
        products,
        news,
        team,
        branches,
        isLoading,
        refreshSiteData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
