import { Controller, Get } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { Categories } from './entitie/categories.entity';

@Controller('categories')
export class CategoriesController {
  constructor(private categoriesService: CategoriesService) {}

  @Get()
  async getAllCategories(): Promise<Categories[]> {
    return await this.categoriesService.getAllCategories();
  }

  @Get('seeder')
  async addCategories(): Promise<string> {
    return await this.categoriesService.addCategories();
  }
}
