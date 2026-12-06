export const LOOP_SECONDS = 15;

export const SITE_URL = 'https://simple-it.pro';

export type TelemetryRow = {
  device: string;
  channel: string;
  packets: string;
  ok: boolean;
};

/** демо-устройства телеметрии SLOT */
export const TELEMETRY_ROWS: TelemetryRow[] = [
  { device: 'SLT-0417', channel: 'tcp/5021', packets: '1 204', ok: true },
  { device: 'SLT-0388', channel: 'tcp/5021', packets: '986', ok: true },
  { device: 'SLT-1093', channel: 'tcp/5022', packets: '2 431', ok: true },
  { device: 'SLT-0752', channel: 'tcp/5021', packets: '0', ok: false },
  { device: 'SLT-0961', channel: 'tcp/5023', packets: '1 677', ok: true },
  { device: 'SLT-0234', channel: 'tcp/5022', packets: '842', ok: true },
  { device: 'SLT-1105', channel: 'tcp/5021', packets: '1 119', ok: true },
];
