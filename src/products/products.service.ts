import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { PrismaService } from '../prisma.service.js';
import { PaginationDto } from '../common/index.js';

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

  async findAll(paginationDto: PaginationDto) {

    const { page, limit } = paginationDto;
    const totalPage = await this.prisma.product.count({
      where: { available: true }
    });

    return {
      data: await this.prisma.product.findMany({
        where: { available: true },
        take: limit,
        skip: (page - 1) * limit,
      }),
      meta: {
        total: totalPage,
        page,
        lastPage: Math.ceil(totalPage / limit),
      }
    };
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id, available: true }
    });

    if( !product ) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {

    const producto = await this.findOne(id);

    const {id:_, ...data} = updateProductDto;

    return this.prisma.product.update({
      where: { id },
      data: data
    });
  }  

  async remove(id: number) {

    const producto = await this.findOne(id);

    // return this.prisma.product.delete({
    //   where: { id }
    // });

    const product = await this.prisma.product.update({
      where: { id },
      data: { available: false }
    });

    return product;
  }
}
