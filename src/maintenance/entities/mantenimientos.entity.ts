import { User } from "src/users/entities/user.entity";
import { Vehicles } from "src/vehicles/entities/vehicles.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('mantenimientos')
export class Mantenimiento {
  // Define the properties of the Mantenimiento entity here
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  vehiculo_id!: number;

  @Column()
  tipo_mantenimiento_id!: number;

  @Column()
  fecha!: Date;

  @Column()
  kilometraje!: number;


  @Column()
  descripcion!: string;


  @Column()
  costo!: number;

  @Column()
  proximo_servicio_km!: number;

  @Column()
  proximo_servicio_fecha!: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'usuario_id' })
  usuario!: User;

  @ManyToOne(() => Vehicles)
  @JoinColumn({ name: 'vehiculo_id' })
  vehiculo!: Vehicles;
}
