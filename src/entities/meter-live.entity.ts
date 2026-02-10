import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('meter_live_status')
export class MeterLive {
  @PrimaryColumn()
  meterId: string;

  @Column('float')
  kwhConsumedAc: number;

  @Column('float')
  voltage: number;

  @Column({ type: 'timestamptz' })
  timestamp: Date;
}
