import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from './entitie/users.entity';
import { Repository } from 'typeorm';
import { CreateUserDto, UpdateUserDto } from './dto/users.dto';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(Users) private ormUserRepository: Repository<Users>,
  ) {}

  async getAllUsers(
    page: number,
    limit: number,
  ): Promise<Omit<Users, 'password'>[]> {
    const skip = (page - 1) * limit;
    const allUsers = await this.ormUserRepository.find({
      skip: skip,
      take: limit,
    });

    return allUsers.map(({ password, ...userNoPassword }) => userNoPassword);
  }

  async getUserById(id: string): Promise<Omit<Users, 'password' | 'isAdmin'>> {
    const foundUser = await this.ormUserRepository.findOne({
      where: { id },
      relations: {
        orders: {
          orderDetails: {
            products: true,
          },
        },
      },
    });
    if (!foundUser)
      throw new NotFoundException(`No se encontro el usuario con id: ${id}`);
    const { password, isAdmin, ...userNoPassword } = foundUser;
    return userNoPassword;
  }

  async getUserByEmail(email: string): Promise<Users | null> {
    return await this.ormUserRepository.findOneBy({ email });
  }

  async addUser(newUserData: CreateUserDto): Promise<string> {
    const user = this.ormUserRepository.create({
      name: newUserData.name,
      email: newUserData.email,
      password: newUserData.password,
      phone: newUserData.phone,
      address: newUserData.address,
      city: newUserData.city,
      country: newUserData.country,
    });

    const savedUser = await this.ormUserRepository.save(user);
    return savedUser.id;
  }

  async updateUser(
    id: string,
    newUserData: UpdateUserDto,
  ): Promise<Omit<Users, 'password'>> {
    const user = await this.ormUserRepository.findOneBy({ id });

    if (!user) throw new NotFoundException(`No existe usuario con id: ${id}`);

    const mergedUser = this.ormUserRepository.merge(user, newUserData);
    const savedUser = await this.ormUserRepository.save(mergedUser);
    const { password, ...userNoPassword } = savedUser;
    return userNoPassword;
  }

  async deleteUser(id: string) {
    const foundUser = await this.ormUserRepository.findOneBy({ id });
    if (!foundUser) throw new Error(`No existe usuario con id ${id}`);
    this.ormUserRepository.remove(foundUser);
    return foundUser.id;
  }
}
