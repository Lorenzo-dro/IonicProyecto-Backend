import { Module } from '@nestjs/common';
import { ShowsController } from './shows.controller';
import { ShowService } from './services/show/show.service';
import {MongooseModule} from "@nestjs/mongoose";
import {ShowSchema} from "./schemas/show.schema/show.schema";

@Module({
  imports: [
      MongooseModule.forFeature(
          [
            {
              name: 'Show',
              schema: ShowSchema,
              collection: 'tvShows',
            }
          ]
      )
  ],
  controllers: [ShowsController],
  providers: [ShowService]
})
export class ShowsModule {}
