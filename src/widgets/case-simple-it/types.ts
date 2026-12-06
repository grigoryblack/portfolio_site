export interface CaseSimpleItProps {
  tags: string[];
  title: string;
  description: string;
  bullets: string[];
  stack: string[];
  scene: {
    title: string;
    sample: string;
    colDevice: string;
    colChannel: string;
    colPackets: string;
    colStatus: string;
    online: string;
    siteLabel: string;
  };
}
