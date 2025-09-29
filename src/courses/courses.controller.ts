import { Controller, Get, Param } from '@nestjs/common';
import { CoursesService } from './courses.service';

@Controller()
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get('courses')
  getCourses() {
    return this.coursesService.getAllCourses();
  }

  @Get('courses/:id')
  getCourse(@Param('id') id: string) {
    return this.coursesService.getCourseById(id);
  }

  @Get('categories')
  getCategories() {
    return this.coursesService.getAllCategories();
  }
}
