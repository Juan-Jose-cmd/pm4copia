import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Orders } from './entitie/orders.entity';
import { Repository } from 'typeorm';
import { OrderDetails } from './entitie/orderDetails.entity';
import { Users } from 'src/users/entitie/users.entity';
import { Products } from 'src/products/entitie/products.entity';

@Injectable()
export class OrdersRepository {
  constructor(
    @InjectRepository(Orders)
    private ormOrdersRepository: Repository<Orders>,
    @InjectRepository(OrderDetails)
    private ormOrderDetailRepository: Repository<OrderDetails>,
    @InjectRepository(Users)
    private ormUsersRepository: Repository<Users>,
    @InjectRepository(Products)
    private ormProductsRepository: Repository<Products>,
  ) {}

  async getOrderById(id: string): Promise<Orders> {
    const order = await this.ormOrdersRepository.findOne({
      where: { id },
      relations: {
        orderDetails: {
          products: true,
        },
      },
    });

    if (!order) {
      throw new NotFoundException(`Orden con id: ${id} no encontrada`);
    }

    return order;
  }

  async addOrder(newOrderData: any): Promise<Orders[]> {
    const { userId, products } = newOrderData;

    const user = await this.ormUsersRepository.findOneBy({ id: userId });
    if (!user) {
      throw new NotFoundException(`Usuario con id: ${userId} no encontrado`);
    }

    const order = new Orders();
    order.date = new Date();
    order.user = user;
    const newOrder = await this.ormOrdersRepository.save(order);

    const productsArray = await Promise.all(
      products.map(async (element) => {
        const product = await this.ormProductsRepository.findOneBy({
          id: element.id,
        });

        if (!product) {
          throw new NotFoundException(
            `Producto con id: ${element.id} no encontrado`,
          );
        }

        await this.ormProductsRepository.update(
          { id: element.id },
          { stock: product.stock - 1 },
        );

        return product;
      }),
    );

    const total = productsArray.reduce((sum, product) => {
      if (typeof product === 'object' && 'price' in product) {
        return sum + Number(product.price);
      }
      return sum;
    }, 0);

    const orderDetail = new OrderDetails();
    orderDetail.price = Number(Number(total).toFixed(2));
    orderDetail.products = productsArray;
    orderDetail.order = newOrder;
    await this.ormOrderDetailRepository.save(orderDetail);

    return await this.ormOrdersRepository.find({
      where: { id: newOrder.id },
      relations: {
        orderDetails: true,
      },
    });
  }
}
