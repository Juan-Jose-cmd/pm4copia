import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Orders } from '../../orders/entitie/orders.entity';

@Entity({
  name: 'USERS',
})
export class Users {

  /**
   *  Un uuid generado por la BBDD
   * @example '123e4567-e89b-12d3-a456-426655440000'
   */
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /**
   *  Debe ser un string, de maximo 50 caracteres
   * @example 'Juan Perez'
   */
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
  })
  name: string;

   /**
   *  Debe ser un email valido.
   * @example 'juanperez@gmail.com'
   */
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
    unique: true,
  })
  email: string;

   /**
   *  Debe ser un string
   * @example 'aaBB33##'
   */
  @Column({
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  password: string;

   /**
   *  Debe ser un numero
   * @example '1234567'
   */
  @Column({
    type: 'int',
  })
  phone: number;

   /**
   *  Debe ser un string, de maximo 50 caracteres
   * @example 'Argentina'
   */
  @Column({
    type: 'varchar',
    length: 50,
  })
  country: string;

   /**
   *  Debe ser un string
   * @example 'Calle False 123'
   */
  @Column({
    type: 'text',
  })
  address: string;

   /**
   *  Debe ser un string, de maximo 50 caracteres
   * @example 'Rosario'
   */
  @Column({
    type: 'varchar',
    length: 50,
  })
  city: string;

  @Column({
    default: false,
  })
  isAdmin: boolean;

  @OneToMany(() => Orders, (order) => order.user)
  @JoinColumn({ name: 'oder_id' })
  orders: Orders[];
}
