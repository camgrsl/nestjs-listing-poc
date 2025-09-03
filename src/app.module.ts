import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SharedModule } from './shared';
import { CatalogModule } from './catalog/catalog.module';
import { ListingModule } from './listing/listing.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Make config available globally
      envFilePath: '.env', // Load from .env file
    }),
    CqrsModule.forRoot(), 
    SharedModule, 
    CatalogModule, 
    ListingModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
