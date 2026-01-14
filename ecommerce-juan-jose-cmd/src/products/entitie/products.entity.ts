import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Categories } from '../../categories/entitie/categories.entity';
import { OrderDetails } from '../../orders/entitie/orderDetails.entity';

@Entity({
  name: 'PRODUCTS',
})
export class Products {

   /**
   *  Un uuid generado por la BBDD
   * @example '123e4567-e89b-12d3-a456-426655440000'
   */
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /**
   *  Debe ser un string, de maximo 50 caracteres. Debe ser unico
   * @example 'Motorola e5 V3'
   */
  @Column({
    type: 'varchar',
    length: 50,
    unique: true,
    nullable: false,
  })
  name: string;

  /**
   *  Debe ser un string
   */
  @Column({
    type: 'text',
    nullable: false,
  })
  description: string;

  /**
   *  Debe ser un numero
   * @example '1000'
   */
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  price: number;

  /**
   *  Debe ser un numero
   * @example '10'
   */
  @Column({
    type: 'int',
    nullable: false,
  })
  stock: number;

  /**
   *  Debe ser un string.
   * @example 'http://imagenejemplo'
   */
  @Column({
    type: 'text',
    default: 'http://imagenejemplo',
  })
  imgUrl: string;

  @ManyToOne(() => Categories, (category) => category.products)
  @JoinColumn({ name: 'category_id' })
  category: Categories;

  @ManyToMany(() => OrderDetails, (orderDetail) => orderDetail.products)
  orderDetails: OrderDetails[];
}
