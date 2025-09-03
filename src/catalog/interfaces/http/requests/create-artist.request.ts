import { IsString } from 'class-validator';

export class CreateArtistRequest {
  @IsString()
  name: string;
}
