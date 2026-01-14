import { PickType } from '@nestjs/mapped-types';
import { ApiHideProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsEmpty,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsStrongPassword,
  MaxLength,
  MinLength,
  Validate,
} from 'class-validator';
import { MatchPassword } from 'src/decorators/matchPassword.decorator';

export class CreateUserDto {

  /**
   *  Debe ser un string de entre 3 y 80 caracteres
   * @example 'Testing User'
   */
  @IsNotEmpty({ message: 'Nombre no puede estar vacio' })
  @IsString({ message: 'Nombre debe ser un string' })
  @MinLength(3, { message: 'Nombre debe al menos tres caracteres' })
  @MaxLength(80, { message: 'Nombre de maximo 80 caracteres' })
  name: string;

  /**
   *  Debe ser un email valido
   * @example 'testinguser@gmail.com'
   */
  @IsNotEmpty({ message: 'Email no puede estar vacio' })
  @IsEmail({}, { message: 'Email debe ser un email valido' })
  email: string;

  /**
   *  La contraseña debe ser un string de entre 8 y 15 caracteres, Debe contener como minimo una letra mayuscula, una letra minuscula, un simbolo y un numero
   * @example 'aaBB33##'
   */
  @IsNotEmpty({ message: 'La contraseña no puede estar vacia' })
  @IsString({ message: 'La contraseña debe ser un string' })
  @IsStrongPassword(
    {
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    },
    {
      message:
        'Contraseña debe tener una minuscula, una mayuscula, un numero y un simbolo: @!#$%&',
    },
  )
  @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
  @MaxLength(15, { message: 'La contraseña debe tener máximo 15 caracteres' })
  password: string;

  /**
   *  La confirmacion de la contraseña debe ser igual a la contraseña. Debe ser un string de entre 8 y 15 caracteres. 
   *  Debe contener como minimo una letra mayuscula, una letra minuscula, un simbolo y un numero
   * @example 'aaBB33##'
   */
  @IsNotEmpty()
  @Validate(MatchPassword, ['password'])
  confirmPassword: string;

  /**
   *  Debe ser un numero
   * @example '1112222'
   */
  @IsNotEmpty({ message: 'El numero de telefono es requerido' })
  @IsNumber()
  phone: number;

  /**
   *  Debe ser un string de entre 3 y 80 caracteres
   * @example 'Calle Testing 1234'
   */
  @IsString({ message: 'La direccion debe ser un string' })
  @MinLength(3, { message: 'La direccion debe tener como minimo 3 caracteres' })
  @MaxLength(80, {
    message: 'La direccion debe tener como maximo 80 caracteres',
  })
  address: string;

  /**
   *  Debe ser un string de entre 5 y 20 caracteres
   * @example 'Rosario'
   */
  @IsString({ message: 'La ciudad debe ser un string' })
  @MinLength(5, { message: 'La ciudad debe tener como minimo 5 caracteres' })
  @MaxLength(20, { message: 'La ciudad debe tener como maximo 20 caracteres' })
  city: string;

  /**
   *  Debe ser un string de entre 5 y 20 caracteres
   * @example 'Argentina'
   */
  @IsString({ message: 'El pais debe ser un string' })
  @MinLength(5, { message: 'El pais debe tener como minimo 5 caracteres' })
  @MaxLength(20, { message: 'El pais debe tener como maximo 20 caracteres' })
  country: string;

  @ApiHideProperty()
  @IsEmpty()
  isAdmin: boolean;
}

export class UpdateUserDto {

  /**
   *  Debe ser un string de entre 3 y 80 caracteres
   * @example 'Testing User'
   */
  @IsEmpty()
  name: string;

  /**
   *  Debe ser un email valido
   * @example 'testinguser@gmail.com'
   */
  @IsEmpty()
  email: string;

  /**
   *  Debe ser un string de entre 3 y 80 caracteres
   * @example 'Calle Testing 1234'
   */
  @IsOptional()
  @IsString({ message: 'La direccion debe ser un string' })
  @MinLength(3, { message: 'La direccion debe tener como minimo 3 caracteres' })
  @MaxLength(80, {
    message: 'La direccion debe tener como maximo 80 caracteres',
  })
  address: string;

  /**
   *  Debe ser un string de entre 5 y 20 caracteres
   * @example 'Testing City'
   */
  @IsOptional()
  @IsString({ message: 'La ciudad debe ser un string' })
  @MinLength(5, { message: 'La ciudad debe tener como minimo 5 caracteres' })
  @MaxLength(20, { message: 'La ciudad debe tener como maximo 20 caracteres' })
  city: string;

  /**
   *  Debe ser un string de entre 5 y 20 caracteres
   * @example 'Testing Country'
   */
  @IsOptional()
  @IsString({ message: 'El pais debe ser un string' })
  @MinLength(5, { message: 'El pais debe tener como minimo 5 caracteres' })
  @MaxLength(20, { message: 'El pais debe tener como maximo 20 caracteres' })
  country: string;
}

export class LoginUserDto extends PickType(CreateUserDto, [
  'email',
  'password',
]) {}
