export type Stream = 'PRD' | 'PCO' | 'OSS' | 'EIS' | 'FMIS' | 'HRMS' | 'PRMS' | 'PORTAL' | 'LIS' |
'OTHERS' | '';
export type View = 'home' | 'kanban' | 'scrum' | 'history';
export interface StreamBlocker {
total: number;
versions: Record<string, number>;
}
export interface StreamHealth {
todo: number;
inProgress: number;
done: number;
}
export interface DeliveryStatus {
onTime: number;
delayed: number;
}
export interface HomeData {
buildsPerStream: Record<Stream, number>;
streamHealthStatus: Record<Stream, StreamHealth>;
deliveryStatus: Record<Stream, DeliveryStatus>;
blockersByStream: Record<Stream, number>;
}