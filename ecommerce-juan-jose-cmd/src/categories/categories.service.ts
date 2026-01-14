import { Injectable } from '@nestjs/common';
import { CategoriesRepository } from './categories.repository';
import { Categories } from './entitie/categories.entity';

@Injectable()
export class CategoriesService {
  constructor(private categoriesRepository: CategoriesRepository) {}

  async getAllCategories(): Promise<Categories[]> {
    return await this.categoriesRepository.getAllCategories();
  }

  async addCategories(): Promise<string> {
    return await this.categoriesRepository.addCategories();
  }
}
