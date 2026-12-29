class PaymentProcessor {
  constructor() {
    this.criticalTimeout = 25000;
  }

  async processPayment(paymentData) {
    const criticalResult = await Promise.race([
      this.processCriticalPath(paymentData),
      this.timeoutPromise(this.criticalTimeout, 'critical_timeout')
    ]);

    this.processNonCriticalPath(paymentData, criticalResult)
      .catch(err => console.error('Async notification error:', err));

    return criticalResult;
  }

  async processCriticalPath(paymentData) {
    await this.validatePayment(paymentData);
    const [fraudResult, paymentResult] = await Promise.all([
      this.quickFraudCheck(paymentData),
      this.callPaymentGateway(paymentData)
    ]);
    if (fraudResult.isBlocked) throw new Error('fraud_detected');
    await this.updateTransactionRecord(paymentResult);
    return paymentResult;
  }

  async processNonCriticalPath(paymentData, result) {
    await Promise.allSettled([
      this.sendUserEmail(paymentData.email),
      this.sendMerchantWebhook(result),
      this.updateAnalytics(result)
    ]);
  }

  async quickFraudCheck(paymentData) {
    const rules = await this.getFraudRules();
    const results = await Promise.allSettled(
      rules.map(rule => this.evaluateRule(rule, paymentData))
    );
    const blocked = results.some(
      r => r.status === 'fulfilled' && r.value.isBlocked
    );
    return { isBlocked: blocked };
  }

  timeoutPromise(ms, message) {
    return new Promise((_, reject) =>
      setTimeout(() => reject(new Error(message)), ms)
    );
  }
}
