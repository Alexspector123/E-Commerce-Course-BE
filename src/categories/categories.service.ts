import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class CategoriesService {
  constructor(private readonly database: DatabaseService) {}

  async findAll() {
    return await this.database.category.findMany({ orderBy: { name: 'asc' } });
  }
}
