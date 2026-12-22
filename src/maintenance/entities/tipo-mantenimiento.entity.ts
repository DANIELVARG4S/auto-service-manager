import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tipos_mantenimiento')
export class TipoMantenimiento {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nombre!: string;

  @Column()
  descripcion!: string;

  @Column({ type: 'integer', default: 1 })
  estatus!: number;
}
