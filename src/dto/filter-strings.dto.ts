import { IsOptional, IsBoolean, IsNumber, IsString, IsInt, Min, Max } from 'class-validator';
import { Transform } from 'class-transformer';

export class FilterStringsDto {
  @IsOptional()
  @Transform(({ value }) => value === 'true')
  @IsBoolean()
  is_palindrome?: boolean;

  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsInt()
  @Min(0)
  min_length?: number;

  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsInt()
  @Min(0)
  max_length?: number;

  @IsOptional()
  @Transform(({ value }) => parseInt(value))
  @IsInt()
  @Min(0)
  word_count?: number;

  @IsOptional()
  @IsString()
  contains_character?: string;
}
