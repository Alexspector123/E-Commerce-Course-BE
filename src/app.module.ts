import { Module } from '@nestjs/common';
import { CoursesController } from './courses/courses.controller';
import { CoursesService } from './courses/courses.service';
import { CategoriesController } from './categories/categories.controller';
import { CategoriesService } from './categories/categories.service';
import { DatabaseService } from './database/database.service';

@Module({
  imports: [],
  controllers: [CoursesController, CategoriesController],
  providers: [DatabaseService, CoursesService, CategoriesService],
})
export class AppModule {}
