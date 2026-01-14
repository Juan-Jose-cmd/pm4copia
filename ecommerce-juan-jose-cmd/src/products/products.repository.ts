import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Products } from './entitie/products.entity';
import { Repository } from 'typeorm';
import { Categories } from 'src/categories/entitie/categories.entity';
import data from '../utils/data.json';

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectRepository(Products)
    private ormProductsRepository: Repository<Products>,
    @InjectRepository(Categories)
    private ormCategoriesRepository: Repository<Categories>,
  ) {}

  async getAllProducts(page: number, limit: number): Promise<Products[]> {
    const skip = (page - 1) * limit;
    const products = await this.ormProductsRepository.find({
      relations: {
        category: true,
      },
      skip: skip,
      take: limit,
    });
    return products;
  }

  async addProducts(): Promise<string> {
    const categories = await this.ormCategoriesRepository.find();
    await Promise.all(
      data.map(async (element) => {
        const category = categories.find(
          (category) => category.name === element.category,
        );

        if (!category)
          throw new Error(`La categoria ${element.category} no existe`);

        const product = new Products();
        product.name = element.name;
        product.description = element.description;
        product.price = element.price;
        product.stock = element.stock;
        product.category = category;

        await this.ormProductsRepository
          .createQueryBuilder()
          .insert()
          .into(Products)
          .values(product)
          .orUpdate(['description', 'price', 'imgUrl', 'stock'], ['name'])
          .execute();
      }),
    );
    return 'Productos agregados';
  }

  async getProductById(id: string): Promise<Products> {
    const product = await this.ormProductsRepository.findOneBy({ id });
    if (!product) {
      throw new NotFoundException(`Producto con id: ${id} no encontrado`);
    }
    return product;
  }

  async updateProduct(
    id: string,
    productNewData: Products,
  ): Promise<Products | null> {
    await this.ormProductsRepository.update(id, productNewData);
    const upadatedProduct = await this.ormProductsRepository.findOneBy({
      id,
    });
    return upadatedProduct;
  }

  async deleteProduct(id: string): Promise<string | null> {
    const product = await this.ormProductsRepository.findOneBy({ id });
    if (!product) return null;
    await this.ormProductsRepository.delete(id);
    return product.id;
  }
}
