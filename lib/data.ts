// lib/data.ts

import { Stream, StreamBlocker, HomeData, DeploymentItem, MilestoneItem, MetricItem, StreamHealth, DeliveryStatus } from '../types';

// Data structure mirroring the original select dropdown options
export const streamVersions: Record<Exclude<Stream, ''>, string[]> = {
  PRD: [
    'PRD 47.1.0 Replicate All',
    'PRD 47.3.0 LRA Logo Update',
    'PRD 47.3.1 PM1299, PM1291, PM1043',
  ],
  PCO: [
    'MUT 2.2',
    'PCO 9.10.0 - Auto Assignment SCPAS',
    'PCO 10.0.0 - GIS Upgrade+Enhancements+ PM Tickets',
    'MUT 3.0.0 - GIS Upgrade',
  ],
  OSS: ['OSS Project 1', 'OSS Project 2'],
  EIS: [
    'EIS 2.3.2 Day -1 Phase 1',
    'EIS 2.4 INC/TAT/ProcTran',
    'EIS 2.4.1 Log Extract',
  ],
  FMIS: ['FMIS 3.9.0', 'FMIS 4.0.0'],
  HRMS: ['HRMS 2.1.0', 'HRMS 2.2.0'],
  PRMS: ['PRMS 1.5.0'],
  PORTAL: ['PORTAL 3.0.0'],
  LIS: ['LIS 3.4.0', 'LIS 3.5.0'],
  OTHERS: ['Other Project 1', 'Other Project 2'],
};

// Data structure for the Blockers Summary (Left Sidebar)
export const streamBlockers: Record<Exclude<Stream, ''>, StreamBlocker> = {
  PRD: {
    total: 12,
    versions: {
      'PRD 47.1.0 Replicate All': 4,
      'PRD 47.3.0 LRA Logo Update': 4,
      'PRD 47.3.1 PM1299, PM1291, PM1043': 4,
    },
  },
  PCO: { total: 1, versions: { 'MUT 2.2': 1 } },
  OSS: { total: 0, versions: {} },
  EIS: {
    total: 3,
    versions: { 'EIS 2.3.2 Day -1 Phase 1': 2, 'EIS 2.4 INC/TAT/ProcTran': 1 },
  },
  FMIS: { total: 1, versions: { 'FMIS 3.9.0': 1 } },
  HRMS: { total: 0, versions: {} },
  PRMS: { total: 1, versions: { 'PRMS 1.5.0': 1 } },
  PORTAL: { total: 2, versions: { 'PORTAL 3.0.0': 2 } },
  LIS: { total: 1, versions: { 'LIS 3.4.0': 1 } },
  OTHERS: { total: 0, versions: {} },
};

// Data structure for the Home View charts
export const homeData: HomeData = {
  buildsPerStream: {
    PRD: 12, PCO: 8, OSS: 5, EIS: 7, FMIS: 6, HRMS: 4, PRMS: 3, PORTAL: 4, LIS: 5, OTHERS: 2,
  } as Record<Stream, number>,
  streamHealthStatus: {
    PRD: { todo: 15, inProgress: 8, done: 12 },
    PCO: { todo: 10, inProgress: 6, done: 8 },
    OSS: { todo: 5, inProgress: 3, done: 7 },
    EIS: { todo: 8, inProgress: 5, done: 6 },
    FMIS: { todo: 7, inProgress: 4, done: 9 },
    HRMS: { todo: 4, inProgress: 2, done: 5 },
    PRMS: { todo: 3, inProgress: 2, done: 4 },
    PORTAL: { todo: 6, inProgress: 3, done: 5 },
    LIS: { todo: 5, inProgress: 3, done: 6 },
    OTHERS: { todo: 2, inProgress: 1, done: 3 },
  } as Record<Stream, StreamHealth>,
  deliveryStatus: {
    PRD: { onTime: 4, delayed: 1 },
    PCO: { onTime: 2, delayed: 2 },
    OSS: { onTime: 2, delayed: 3 },
    EIS: { onTime: 1, delayed: 1 },
    FMIS: { onTime: 2, delayed: 4 },
    HRMS: { onTime: 4, delayed: 1 },
    PRMS: { onTime: 3, delayed: 2 },
    PORTAL: { onTime: 5, delayed: 1 },
    LIS: { onTime: 2, delayed: 1 },
    OTHERS: { onTime: 1, delayed: 0 },
  } as Record<Stream, DeliveryStatus>,
  blockersByStream: {
    PRD: 12, PCO: 1, OSS: 7, EIS: 3, FMIS: 1, HRMS: 0, PRMS: 1, PORTAL: 2, LIS: 1, OTHERS: 0,
  } as Record<Stream, number>,
};

// Data structure for the Right Sidebar - Upcoming Deployments
export const deploymentData: DeploymentItem[] = [
  { date: '16 Sep 2025', title: 'PHILARIS CO - MUT 2.2', status: 'red' },
  { date: '18 Sep 2025', title: 'CLRP 4.0.0', status: 'orange' },
  { date: '20 Sep 2025', title: 'FMIS 3.9.0', status: 'orange' },
  { date: '22 Sep 2025', title: 'LIS 3.4.0', status: 'green' },
];

// Data structure for the Right Sidebar - Deployed Projects
export const deployedData: DeploymentItem[] = [
  { date: '20 Sep 2025', title: 'PRD 47.3.0', status: 'green' },
  { date: '5 Sep 2025', title: 'PCO 9.9.0', status: 'red', planned: '1 Sep 2025' },
  { date: '1 Sep 2025', title: 'OSS 3.2.0', status: 'red', planned: '28 Aug 2025' },
];

// Data structure for the History View - Milestones
export const projectMilestones: MilestoneItem[] = [
  {
    date: 'Sep 10, 2025',
    title: 'PRD 47.3.0 Deployment',
    desc: 'Successfully deployed to production environment',
  },
  {
    date: 'Sep 5, 2025',
    title: 'PRD 47.3.0 Release',
    desc: 'Completed all testing phases',
  },
  {
    date: 'Sep 1, 2025',
    title: 'PRD 47.3.0 Launch',
    desc: 'System went live with minimal issues',
  },
];

// Data structure for the History View - Metrics
export const projectMetrics: MetricItem[] = [
  { label: 'Total Tasks Completed', value: '247' },
  { label: 'Average Sprint Velocity', value: '38.5' },
  { label: 'On-Time Delivery Rate', value: '87%' },
  { label: 'Bug Rate', value: '2.3%' },
];