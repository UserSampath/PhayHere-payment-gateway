import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import CryptoJS from 'crypto-js';
@Injectable()
export class PaymentService {
  private merchantId: string;
  private merchantSecret: string;
  private authorizationCode: string;
  private payHereUrl: string;

  constructor(private configService: ConfigService) {
    this.merchantId = this.configService.get<string>('MERCHANT_ID', '');
    this.merchantSecret = this.configService.get<string>('MERCHANT_SECRET', '');
    this.authorizationCode = this.configService.get<string>(
      'AUTHORIZATION_CODE',
      '',
    );
    this.payHereUrl = this.configService.get<string>('PAYHERE_URL', '');
  }

  generatePayHereHash(amount: number, orderId: string, currency: string) {
    const formattedAmount = Number(amount).toFixed(2);

    const innerHash = CryptoJS.MD5(this.merchantSecret)
      .toString()
      .toUpperCase();

    const finalString =
      this.merchantId + orderId + formattedAmount + currency + innerHash;

    const outerHash = CryptoJS.MD5(finalString).toString().toUpperCase();

    return { hash: outerHash, merchantId: this.merchantId };
  }

  verifySignature = (
    merchant_id: string,
    order_id: string,
    payhere_amount: string,
    payhere_currency: string,
    status_code: string,
    md5sig: string,
  ): boolean => {
    const localSig = CryptoJS.MD5(
      merchant_id +
        order_id +
        payhere_amount +
        payhere_currency +
        status_code +
        CryptoJS.MD5(this.merchantSecret).toString().toUpperCase(),
    )
      .toString()
      .toUpperCase();

    return localSig === md5sig;
  };

  async charge(access_token: string, amount: number) {
    try {
      const response = await axios.post(
        `${this.payHereUrl}/payment/charge`,
        {
          type: 'PAYMENT',
          order_id: 'Order12345',
          items: 'Taxi Hire 123',
          currency: 'LKR',
          amount: amount,
          customer_token: 'D992E8F9EB090834E2CE291A9259D248',
          custom_1: 'custom parameter 1',
          custom_2: null,
          notify_url: 'http://www.abc.com/hire/notify',
          itemList: [
            {
              name: 'Hire from Colombo 1 to Colombo 4',
              number: 'HIRE_12345',
              quantity: 1,
              unit_amount: 300.0,
            },
            {
              name: 'Tax',
              number: 'TAX_12345',
              quantity: 1,
              unit_amount: 45.67,
            },
          ],
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${access_token}`,
          },
        },
      );

      console.log('response:', response.data);
      return response.data.msg;
    } catch (error) {
      console.log('error:', error);
      throw new InternalServerErrorException('Charge failed');
    }
  }

  async retrievePayments(access_token: string, orderId: string) {
    try {
      const response = await axios.get(
        `${this.payHereUrl}/payment/search${orderId && `?order_id=${orderId}`}`,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${access_token}`,
          },
        },
      );

      console.log('response:', response.data);
      return response.data;
    } catch (error) {
      console.log('error:', error);
      throw new InternalServerErrorException('Retrieve payments failed');
    }
  }

  async retrieveSubscriptions(access_token: string) {
    try {
      const response = await axios.get(`${this.payHereUrl}/subscription`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${access_token}`,
        },
      });

      console.log('response: ', response.data);
      return response.data;
    } catch (error) {
      console.log('error:', error);
      throw new InternalServerErrorException(
        'failed to Retrieve Subscriptions',
      );
    }
  }

  async refundPayment(access_token: string, paymentId: string) {
    try {
      const response = await axios.post(
        `${this.payHereUrl}/payment/refund`,
        {
          payment_id: paymentId,
          description: 'Customer requested refund',
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${access_token}`,
          },
        },
      );

      console.log('response:  ', response.data);
      return response.data;
    } catch (error) {
      console.log('error:', error);
      throw new InternalServerErrorException(
        'failed to Retrieve Subscriptions',
      );
    }
  }

  async retrievePaymentsOfSubscription(
    access_token: string,
    subscriptionId: string,
  ) {
    try {
      const response = await axios.get(
        `${this.payHereUrl}/subscription/${subscriptionId}/payments`,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${access_token}`,
          },
        },
      );

      console.log('response: ', response.data);
      return response.data;
    } catch (error) {
      console.log('error:', error);
      throw new InternalServerErrorException(
        'failed Retrieve Payments Of Subscription',
      );
    }
  }

  async getAccessToken(): Promise<string> {
    try {
      const response = await axios.post(
        `${this.payHereUrl}/oauth/token`,
        {
          grant_type: 'client_credentials',
        },
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Basic ${this.authorizationCode}`,
          },
        },
      );
      console.log('response:', response.data);
      //TODO: save and use the access token for further requests
      if (!response.data?.access_token) {
        throw new InternalServerErrorException('Failed to get access token');
      }
      return response.data.access_token;
    } catch (error) {
      throw new InternalServerErrorException('Failed to get access token');
    }
  }
}
