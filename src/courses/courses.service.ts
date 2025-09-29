import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class CoursesService {
  constructor(private readonly database: DatabaseService) {}

  async getAllCourses() {
    return await this.database.course.findMany({
      include: { category: true },
    });
  }

  async getCourseById(id: string) {
    return await this.database.course.findUnique({
      where: { id },
      include: { category: true },
    });
  }

  async getAllCategories() {
    return await this.database.category.findMany({
      include: { courses: true },
    });
  }
}
