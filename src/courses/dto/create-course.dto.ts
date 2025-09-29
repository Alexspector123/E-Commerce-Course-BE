import { IsString, IsNumber, IsDateString } from 'class-validator';

export class CreateCourseDto {
  @IsString() title: string;
  @IsString() instructor: string;
  @IsNumber() rating: number;
  @IsNumber() students: number;
  @IsString() duration: string;
  @IsNumber() price: number;
  @IsNumber() originalPrice: number;
  @IsString() level: string;
  @IsString() image: string;
  @IsString() language: string;
  @IsString() description: string;
  @IsNumber() lesson: number;
  @IsDateString() lastUpdated: string;
  @IsString() categoryKey: string; // we will resolve to categoryId in service
}
