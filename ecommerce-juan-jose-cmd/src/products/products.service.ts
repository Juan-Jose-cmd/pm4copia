import { Injectable } from '@nestjs/common';
import { ProductsRepository } from './products.repository';
import { Products } from './entitie/products.entity';

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  async getAllProducts(page: number, limit: number): Promise<Products[]> {
    return await this.productsRepository.getAllProducts(page, limit);
  }

  async addProduct(): Promise<string> {
    return await this.productsRepository.addProducts();
  }

  async getProductById(id: string): Promise<Products> {
    return await this.productsRepository.getProductById(id);
  }

  async updateProduct(
    id: string,
    productNewData: Products,
  ): Promise<Products | null> {
    return await this.productsRepository.updateProduct(id, productNewData);
  }

  async deleteProduct(id: string): Promise<string | null> {
    return await this.productsRepository.deleteProduct(id);
  }
}
