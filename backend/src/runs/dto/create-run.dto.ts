import {
  IsInt,
  IsString,
  Min,
} from 'class-validator';

export class CreateRunDto {

  @IsString()
  game_id: string;

  @IsString()
  category_id: string;

  @IsInt()
  @Min(1)
  time_seconds: number;

  @IsString()
  video_url: string;
}