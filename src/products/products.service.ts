import { Injectable, Logger } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { PrismaService } from '../prisma.service.js';

@Injectable()
export class ProductsService {

  private logger = new Logger('ProductsService');

  constructor(private readonly prisma: PrismaService) {
    this.logger.log('ProductsService initialized');
  }

  async create(createProductDto: CreateProductDto) {

    const product = await this.prisma.product.create({
      data: createProductDto 
    });

    return product;
  }

  findAll() {
    return this.prisma.product.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
