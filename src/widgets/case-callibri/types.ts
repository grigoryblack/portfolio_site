export interface CaseCallibriProps {
  tags: string[];
  title: string;
  description: string;
  bullets: string[];
  stack: string[];
  /** подписи внутри сцены */
  scene: {
    dashboard: string;
    sample: string;
    colSource: string;
    colCampaign: string;
    colQuery: string;
    colType: string;
    colClass: string;
    siteLabel: string;
  };
}
