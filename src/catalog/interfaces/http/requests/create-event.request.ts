import { IsString, IsOptional, IsDateString, IsArray, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateEventRequest {
  @IsString()
  title: string;

  @IsOptional()
  @IsDateString()
  startsAt?: string;

  @IsOptional()
  @IsUUID()
  venueId?: string;

  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  artistIds?: string[];
}
