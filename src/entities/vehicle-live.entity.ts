import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('vehicle_live_status')
export class VehicleLive {
  @PrimaryColumn()
  vehicleId: string;

  @Column('float')
  soc: number;

  @Column('float')
  kwhDeliveredDc: number;

  @Column('float')
  batteryTemp: number;

  @Column({ type: 'timestamptz' })
  timestamp: Date;
}
