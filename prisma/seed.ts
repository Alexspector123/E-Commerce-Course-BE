import { PrismaClient } from '@prisma/client';
import { categories } from 'constants/categories.constant';
import { courseData } from 'constants/courses.constant';

const prisma = new PrismaClient();

async function main() {
  await prisma.category.createMany({
    data: categories,
  });

  const categoryRecords = await prisma.category.findMany();
  const categoryMap: Record<string, string> = {};
  categoryRecords.forEach((c) => {
    categoryMap[c.name] = c.id;
  });

  await prisma.course.createMany({
    data: courseData.map((c) => ({
      title: c.title,
      instructor: c.instructor,
      rating: c.rating,
      students: c.students,
      duration: c.duration,
      price: c.price,
      originalPrice: c.originalPrice,
      level: c.level,
      image: c.image,
      language: c.language,
      description: c.description,
      lesson: c.lesson,
      lastUpdated: new Date(c.lastUpdated),
      categoryId: categoryMap[c.category] || categoryMap['All Courses'],
    })),
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
