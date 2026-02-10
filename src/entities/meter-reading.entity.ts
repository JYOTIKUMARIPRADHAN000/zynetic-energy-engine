import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('meter_readings_history')
@Index(['meterId', 'timestamp'])
export class MeterReading {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  meterId: string;

  @Column('float')
  kwhConsumedAc: number;

  @Column('float')
  voltage: number;

  @Column({ type: 'timestamptz' })
  timestamp: Date;
}
