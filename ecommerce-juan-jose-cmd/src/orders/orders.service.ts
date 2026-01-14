import { Injectable } from '@nestjs/common';
import { OrdersRepository } from './orders.repository';
import { CreateOrderDto } from './dto/orders.dto';
import { Orders } from './entitie/orders.entity';

@Injectable()
export class OrdersService {
  constructor(private odersRepository: OrdersRepository) {}

  async getOrderById(id: string): Promise<Orders> {
    return await this.odersRepository.getOrderById(id);
  }

  async addOrder(newOrderData: CreateOrderDto): Promise<Orders[]> {
    return await this.odersRepository.addOrder(newOrderData);
  }
}
