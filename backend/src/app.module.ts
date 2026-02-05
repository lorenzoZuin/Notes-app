import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NoteModule } from './note/module';
import { CategoryModule } from './category/module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Note } from './note/entity';
import { Category } from './category/entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'notes.sqlite',
      entities: [Note, Category],
      synchronize: true,
    }),
    NoteModule,
    CategoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}