import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { Products } from './entitie/products.entity';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/decorators/roles.decorators';
import { Role } from 'src/users/roles.enum';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @ApiBearerAuth()
  @Get()
  async getAllProducts(
    @Query('page') page: string,
    @Query('limit') limit: string,
  ): Promise<Products[]> {
    if (page && limit)
      return await this.productsService.getAllProducts(
        Number(page),
        Number(limit),
      );
    return await this.productsService.getAllProducts(Number(1), Number(5));
  }

  @Get('seeder')
  async addProducts(): Promise<string> {
    return await this.productsService.addProduct();
  }

  @ApiBearerAuth()
  @Get('id')
  @UseGuards(AuthGuard)
  async getProductById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<Products> {
    return await this.productsService.getProductById(id);
  }

  @ApiBearerAuth()
  @Put('id')
  @Roles(Role.Admin)
  @UseGuards(AuthGuard, RolesGuard)
  async updateProduct(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() productNewData: Products,
  ): Promise<Products | null> {
    return await this.productsService.updateProduct(id, productNewData);
  }

  @Delete()
  async deleteProduct(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<string | null> {
    return await this.productsService.deleteProduct(id);
  }
}
