import {
  IsString,
  IsNotEmpty,
  MinLength,
} from 'class-validator';

export class CreateGameDto {

  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

}