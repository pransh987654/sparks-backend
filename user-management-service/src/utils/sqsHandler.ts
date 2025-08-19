
import { SQSClient, SendMessageCommand, SendMessageCommandInput } from "@aws-sdk/client-sqs";
import { fromEnv } from "@aws-sdk/credential-providers";

class SqsHandler {
  private sqsClient: SQSClient;

  constructor() {
    this.sqsClient = new SQSClient({
      region: process.env.AWS_REGION,
      credentials: fromEnv(),
    });
  }

  async sendMessage({
    phone,
    name,
    email,
  }: {
    phone?: string;
    name?: string;
    email?: string;
  }): Promise<void> {
    const params: SendMessageCommandInput = {
      QueueUrl: process.env.LEAD_QUEUE_URL as string,
      MessageBody: JSON.stringify({ phone, name, email }),
    };

    try {
      const command = new SendMessageCommand(params);
      const result = await this.sqsClient.send(command);
      console.log(
        `✅ Message sent to SQS. Email: ${email}, MessageId: ${result.MessageId}`
      );
    } catch (error) {
      this.handleError(error, `Failed to send message to SQS for email: ${email}`);
    }
  }

  private handleError(error: unknown, messageType: string): void {
    if (error instanceof Error) {
      console.error(
        `Failed to send ${messageType} message to SQS: ${error.message}`
      );
      console.error(error.stack);
    } else {
      console.error(
        `An unknown error occurred while sending ${messageType} message:`,
        error
      );
    }
    throw new Error(`Failed to queue ${messageType} message`);
  }
}

export default new SqsHandler();
