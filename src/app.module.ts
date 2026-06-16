import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import 'dotenv/config';
import {MongooseModule} from "@nestjs/mongoose";
import { ShowsModule } from './shows/shows.module';
import * as process from "node:process";
import {ConfigModule, ConfigService} from "@nestjs/config";
import {async} from "rxjs";

@Module({
  imports: [
      ConfigModule.forRoot({isGlobal: true}),
      MongooseModule.forRootAsync({
          imports: [ConfigModule],
          useFactory: async (configService: ConfigService) => ({
              uri: configService.get<string>('DB'),
          }),
          inject: [ConfigService],
      }),
      ShowsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
