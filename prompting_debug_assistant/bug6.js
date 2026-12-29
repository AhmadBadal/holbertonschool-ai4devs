class PaymentProcessor {
  constructor() {
    this.timeout = 30000; // 30 seconds
  }

  async processPayment(paymentData) {
    const startTime = Date.now();
    try {
      await this.validatePayment(paymentData);      // 200ms avg
      await this.checkFraudRules(paymentData);      // 5s avg - BOTTLENECK
      const result = await this.callPaymentGateway(paymentData); // 10s avg
      await this.updateTransactionRecord(result);   // 500ms avg
      await this.sendNotifications(paymentData, result); // 15s avg - BOTTLENECK
      return result;
    } catch (error) {
      if (Date.now() - startTime > this.timeout) {
        throw new Error('transaction_timeout');
      }
      throw error;
    }
  }

  async checkFraudRules(paymentData) {
    const rules = await this.getFraudRules();
    for (const rule of rules) {
      const result = await this.evaluateRule(rule, paymentData);
      if (result.isBlocked) throw new Error('fraud_detected');
    }
  }

  async sendNotifications(paymentData, result) {
    await this.sendUserEmail(paymentData.email);
    await this.sendMerchantWebhook(result);
    await this.updateAnalytics(result);
  }
}
