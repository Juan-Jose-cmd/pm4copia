import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserDto } from 'src/users/dto/users.dto';
import { UsersRepository } from 'src/users/users.repository';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: UsersRepository,
    private readonly jwtService: JwtService,
  ) {}

  getAuth() {
    return 'Auth';
  }

  async singIn(email: string, password: string) {
    const foundUser = await this.userRepository.getUserByEmail(email);

    if (!foundUser) {
      throw new UnauthorizedException(`Email o pasword incorrectos`);
    }

    const validPassword = await bcrypt.compare(password, foundUser.password);
    if (!validPassword)
      throw new UnauthorizedException('Email o password incorrectos');

    const payload = {
      id: foundUser.id,
      email: foundUser.email,
      isAdmin: foundUser.isAdmin,
    };
    const token = this.jwtService.sign(payload);

    return {
      message: 'Usuario logueado',
      token: token,
    };
  }

  async singUp(newUserData: CreateUserDto) {
    const { email, password } = newUserData;

    const foundUser = await this.userRepository.getUserByEmail(email);
    if (foundUser)
      throw new BadRequestException('Email ya se encuentraregistrado');

    const hashedPassword = await bcrypt.hash(password, 10);

    return await this.userRepository.addUser({
      ...newUserData,
      password: hashedPassword,
    });
  }
}
