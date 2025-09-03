import { IsString, IsOptional, IsNumber, Min, Length, Matches } from 'class-validator';

export class CreateVenueRequest {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  city?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  capacity?: number;

  @IsOptional()
  @IsString()
  @Length(2, 2)
  @Matches(/^[A-Z]{2}$/, { message: 'Country code must be exactly 2 uppercase letters' })
  countryCode?: string;
}
