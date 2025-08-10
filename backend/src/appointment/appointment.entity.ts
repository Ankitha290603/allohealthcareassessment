import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Doctor } from '../doctor/doctor.entity';
import { User } from '../auth/user.entity';

@Entity()
export class Appointment {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Doctor, { eager: true })
  doctor: Doctor;

  @ManyToOne(() => User, { eager: true })
  user: User;

  @Column()
  date: string;

  @Column()
  time: string;

  @Column()
  status: string; // e.g., 'booked', 'completed', 'cancelled'
}
