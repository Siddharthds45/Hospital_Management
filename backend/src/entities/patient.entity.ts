import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Patient {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  contact: string;

  @Column({ default: 'waiting' })
  queueStatus: string;

  @Column({ nullable: true })
  queueNumber: number;
}
