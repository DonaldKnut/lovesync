import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { EcommerceService } from './ecommerce.service';
import { CreateProductDto } from './dto/create-product.dto';
import { CreateOrderDto } from './dto/create-order.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('E-commerce')
@Controller('ecommerce')
export class EcommerceController {
  constructor(private readonly ecommerceService: EcommerceService) {}

  // Product endpoints
  @Get('products')
  @ApiOperation({ summary: 'Get all products' })
  @ApiQuery({ name: 'category', required: false })
  @ApiQuery({ name: 'search', required: false })
  @ApiResponse({
    status: 200,
    description: 'Products retrieved successfully',
  })
  async getAllProducts(
    @Query('category') category?: string,
    @Query('search') search?: string,
  ) {
    return this.ecommerceService.getAllProducts(category, search);
  }

  @Get('products/:id')
  @ApiOperation({ summary: 'Get product by ID' })
  @ApiResponse({
    status: 200,
    description: 'Product retrieved successfully',
  })
  async getProductById(@Param('id') id: string) {
    return this.ecommerceService.getProductById(id);
  }

  @Post('products')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new product (admin only)' })
  @ApiResponse({
    status: 201,
    description: 'Product created successfully',
  })
  async createProduct(@Body() createProductDto: CreateProductDto) {
    return this.ecommerceService.createProduct(createProductDto);
  }

  @Put('products/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update product (admin only)' })
  @ApiResponse({
    status: 200,
    description: 'Product updated successfully',
  })
  async updateProduct(
    @Param('id') id: string,
    @Body() updateData: Partial<CreateProductDto>,
  ) {
    return this.ecommerceService.updateProduct(id, updateData);
  }

  @Delete('products/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete product (admin only)' })
  @ApiResponse({
    status: 200,
    description: 'Product deleted successfully',
  })
  async deleteProduct(@Param('id') id: string) {
    return this.ecommerceService.deleteProduct(id);
  }

  // Order endpoints
  @Post('orders')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new order' })
  @ApiResponse({
    status: 201,
    description: 'Order created successfully',
  })
  async createOrder(@Request() req, @Body() createOrderDto: CreateOrderDto) {
    return this.ecommerceService.createOrder(req.user.id, createOrderDto);
  }

  @Get('orders')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user orders' })
  @ApiResponse({
    status: 200,
    description: 'Orders retrieved successfully',
  })
  async getUserOrders(@Request() req) {
    return this.ecommerceService.getUserOrders(req.user.id);
  }

  @Get('orders/:id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get order by ID' })
  @ApiResponse({
    status: 200,
    description: 'Order retrieved successfully',
  })
  async getOrderById(@Request() req, @Param('id') orderId: string) {
    return this.ecommerceService.getOrderById(req.user.id, orderId);
  }

  @Put('orders/:id/status')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update order status (admin only)' })
  @ApiResponse({
    status: 200,
    description: 'Order status updated successfully',
  })
  async updateOrderStatus(
    @Param('id') orderId: string,
    @Body() body: { status: string },
  ) {
    return this.ecommerceService.updateOrderStatus(orderId, body.status);
  }

  // Wishlist endpoints
  @Post('wishlist/:productId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Add product to wishlist' })
  @ApiResponse({
    status: 201,
    description: 'Product added to wishlist successfully',
  })
  async addToWishlist(@Request() req, @Param('productId') productId: string) {
    return this.ecommerceService.addToWishlist(req.user.id, productId);
  }

  @Delete('wishlist/:productId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove product from wishlist' })
  @ApiResponse({
    status: 200,
    description: 'Product removed from wishlist successfully',
  })
  async removeFromWishlist(
    @Request() req,
    @Param('productId') productId: string,
  ) {
    return this.ecommerceService.removeFromWishlist(req.user.id, productId);
  }

  @Get('wishlist')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user wishlist' })
  @ApiResponse({
    status: 200,
    description: 'Wishlist retrieved successfully',
  })
  async getUserWishlist(@Request() req) {
    return this.ecommerceService.getUserWishlist(req.user.id);
  }

  // Analytics endpoints
  @Get('analytics/sales')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get sales analytics (admin only)' })
  @ApiResponse({
    status: 200,
    description: 'Sales analytics retrieved successfully',
  })
  async getSalesAnalytics() {
    return this.ecommerceService.getSalesAnalytics();
  }
}









