export type ThemeConfig = {
  projectName: string;
  displayName: string;
  domain: string;
  designTemplateId?: string;
  designTemplateName?: string;
  style: string;
  styleDescription?: string;
  colors: Record<string, string>;
  radius: string;
  density: string;
  vector: string;
  vectorFamily?: string;
  illustration?: {
    title: string;
    motifs: string[];
  };
  sidebarVariant: string;
  cardStyle: string;
  layout?: Record<string, string>;
};

export const themeConfig: ThemeConfig = {
  "projectName": "affiliate-management-system",
  "displayName": "Affiliate Management",
  "domain": "crm-affiliate",
  "designTemplateId": "crm-sidebar-ops",
  "designTemplateName": "Affiliate Management Sidebar Ops",
  "style": "crm-major-project",
  "styleDescription": "Affiliate Management layout with crm-vector visuals and domain-specific controls.",
  "colors": {
    "primary": "#7c3aed",
    "accent": "#06b6d4",
    "background": "#faf5ff",
    "surface": "#ffffff",
    "muted": "#ede9fe",
    "text": "#111827"
  },
  "radius": "10px",
  "density": "comfortable",
  "vector": "crm-vector",
  "vectorFamily": "crm-affiliate",
  "illustration": {
    "title": "Affiliate Management visual",
    "motifs": [
      "Affiliate Customers",
      "Affiliate Leads",
      "Affiliate Deals",
      "Affiliate Interactions"
    ]
  },
  "sidebarVariant": "sidebar-ops",
  "cardStyle": "insight-panel",
  "layout": {
    "variant": "sidebar-ops"
  }
};
