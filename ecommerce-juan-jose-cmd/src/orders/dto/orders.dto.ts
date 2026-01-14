import { ArrayNotEmpty, IsArray, IsNotEmpty, IsUUID } from 'class-validator';
import { Products } from 'src/products/entitie/products.entity';

export class CreateOrderDto {
  
  /**
   *  Un uuid generado por la BBDD
   * @example '123e4567-e89b-12d3-a456-426655440000'
   */
  @IsNotEmpty({ message: 'El userId es requerido' })
  @IsUUID(4, { message: 'Deber un UUID version 4' })
  userId: string;

  /**
   *  Debe ser un array. Debe contener al menos un producto
   */
  @IsArray({ message: 'Tiene que ser un array' })
  @ArrayNotEmpty({ message: 'Tiene que tener al menos un producto' })
  products: Partial<Products>[];
}
