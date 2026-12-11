export interface Internship {
  id: number;
  matricula: string;
  empresa: string;
  area: string;
  horas: number;
  modalidad: 'PRESENCIAL' | 'REMOTA' | 'HIBRIDA';
  fechaSolicitud: Date;
  estado: 'PENDIENTE' | 'APROBADA' | 'RECHAZADA';
}