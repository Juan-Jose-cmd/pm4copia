import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Products } from 'src/products/entitie/products.entity';

@Entity({
  name: 'CATEGORIES',
})
export class Categories {

  /**
   * Un uuid generado por la BBDD
   * @example '123e4567-e89b-12d3-a456-426655440000'
   */
  @PrimaryGeneratedColumn('uuid')
  id: string;

  /**
   *  Debe ser un string de maximo 5o caracteres
   * @example 'Celular'
   */
  @Column({
    type: 'varchar',
    length: 50,
    nullable: false,
    unique: true,
  })
  name: string;

  @OneToMany(() => Products, (product) => product.category)
  @JoinColumn()
  products: Products[];
}
