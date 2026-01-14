import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Products } from 'src/products/entitie/products.entity';
import { Orders } from './orders.entity';

@Entity({
  name: 'ORDERSDETAILS',
})
export class OrderDetails {

  /**
   *  Un uuid generado por la BBDD
   * @example '123e4567-e89b-12d3-a456-426655440000'
   */
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /**
   *  Debe ser un numero
   * @example '1000'
   */
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  price: number;

  @OneToOne(() => Orders, (order) => order.orderDetails)
  @JoinColumn({ name: 'order_id' })
  order: Orders;

  @ManyToMany(() => Products, (product) => product.orderDetails)
  products: Products[];
}
