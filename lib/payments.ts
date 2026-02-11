import { randomUUID } from "node:crypto";

type ChargeInput = {
  amountCents: number;
  buyerEmail: string;
  orderReference: string;
};

type ChargeResponse = {
  success: boolean;
  provider: "mock";
  reference: string;
  failureReason?: string;
};

export interface PaymentGateway {
  charge(input: ChargeInput): Promise<ChargeResponse>;
}

class MockGateway implements PaymentGateway {
  async charge(input: ChargeInput): Promise<ChargeResponse> {
    if (!input.buyerEmail || input.amountCents <= 0) {
      return {
        success: false,
        provider: "mock",
        reference: `mock-failed-${randomUUID().slice(0, 8)}`,
        failureReason: "Dados de pagamento inválidos.",
      };
    }

    return {
      success: true,
      provider: "mock",
      reference: `mock-${randomUUID().slice(0, 12)}`,
    };
  }
}

export const paymentGateway: PaymentGateway = new MockGateway();
