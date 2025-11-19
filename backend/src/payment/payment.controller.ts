import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { PaymentService } from './payment.service';
interface CreatePaymentDto {
  amount: number;
  orderId: string;
  currency: string;
}

interface ChargeDto {
  amount: number;
}

interface RetrieveDto {
  orderId: string;
}

interface RefundDto {
  paymentId: string;
}
@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('generate-hash')
  createPayment(@Body() body: CreatePaymentDto) {
    const { amount, orderId, currency } = body;
    const { hash, merchantId } = this.paymentService.generatePayHereHash(
      amount,
      orderId,
      currency,
    );

    return {
      merchantId,
      hash,
    };
  }

  @Post('charge')
  @HttpCode(HttpStatus.OK)
  async charge(@Body() body: ChargeDto) {
    const { amount } = body;
    const access_token = await this.paymentService.getAccessToken();
    const message = await this.paymentService.charge(access_token, amount);
    return { message };
  }

  @Post('retrieve')
  @HttpCode(HttpStatus.OK)
  async retrieve(@Body() body: RetrieveDto) {
    const { orderId } = body;
    const access_token = await this.paymentService.getAccessToken();
    const data = await this.paymentService.retrievePayments(
      access_token,
      orderId,
    );
    return data;
  }

  @Get('subscriptions')
  @HttpCode(HttpStatus.OK)
  async getSubscriptions() {
    const access_token = await this.paymentService.getAccessToken();
    const data = await this.paymentService.retrieveSubscriptions(access_token);
    return data;
  }

  @Put('refund')
  @HttpCode(HttpStatus.OK)
  async refund(@Body() body: RefundDto) {
    const { paymentId } = body;
    const access_token = await this.paymentService.getAccessToken();
    const data = await this.paymentService.refundPayment(
      access_token,
      paymentId,
    );
    return data;
  }

  @Get('payments-of-subscription/:id')
  @HttpCode(HttpStatus.OK)
  async paymentsOfSubscription(@Param('id') subscriptionId: string) {
    const access_token = await this.paymentService.getAccessToken();
    const data = await this.paymentService.retrievePaymentsOfSubscription(
      access_token,
      subscriptionId,
    );
    return data;
  }

  @Post('notify')
  handlePaymentNotification(@Body() body: any) {
    const {
      merchant_id,
      order_id,
      payhere_amount,
      payhere_currency,
      status_code,
      md5sig,
    } = body;

    const isVerified = this.paymentService.verifySignature(
      merchant_id,
      order_id,
      payhere_amount,
      payhere_currency,
      status_code,
      md5sig,
    );
    if (isVerified) {
      console.log('Payment notification verified successfully.');
      switch (status_code) {
        case '2':
          console.log(`Payment for order ${order_id} was successful.`);
          break;
        case '0':
          console.log(`Payment for order ${order_id} is pending.`);
          break;
        case '-1':
          console.log(`Payment for order ${order_id} canceled.`);
          break;
        case '-3':
          console.log(`Payment for order ${order_id} chared back.`);
          break;
        default:
          console.log(
            `Unknown status code ${status_code} for order ${order_id}.`,
          );
          break;
      }
    }

    console.log('handlePaymentNotification ~ body:', body);
  }
}
